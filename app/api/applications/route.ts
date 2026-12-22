import { createHmac } from "node:crypto";
import { applicationsOpen } from "../../apply/availability";
import { years, areas, interests, recipient } from "../../apply/settings";
export async function POST(request: Request) {
  const fail = (status: number, error: string) =>
    Response.json({ error }, { status });
  if (!applicationsOpen())
    return fail(503, "Applications are currently paused.");
  if (request.headers.get("origin") !== new URL(request.url).origin)
    return fail(403, "Please use the application page.");
  if (!request.headers.get("content-type")?.startsWith("application/json"))
    return fail(415, "Expected a JSON application.");
  const reader = request.body?.getReader();
  if (!reader) return fail(400, "Missing application.");
  const chunks: Uint8Array[] = [];
  let bytes = 0;
  let input;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.length;
      if (bytes > 12000) {
        await reader.cancel();
        return fail(413, "Application too long.");
      }
      chunks.push(value);
    }
    input = JSON.parse(Buffer.concat(chunks).toString());
  } catch {
    return fail(400, "Invalid application.");
  }
  if (!input || typeof input !== "object" || input.website)
    return fail(400, "Invalid application.");
  const fields = [
    "name",
    "email",
    "year",
    "area",
    "interest",
    "motivation",
    "work",
    "url",
  ] as const;
  const limits = [120, 254, 20, 40, 30, 1200, 1200, 500];
  const values: string[] = [];
  for (const [i, key] of fields.entries()) {
    const v = input[key] ?? "";
    if (typeof v !== "string" || (!v.trim() && i < 6) || v.length > limits[i])
      return fail(422, "Please check the " + key + " field.");
    values.push(v.trim());
  }
  const [, email, year, area, interest, , , url] = values;
  if (
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    !years.includes(year) ||
    !areas.includes(area) ||
    !interests.includes(interest)
  )
    return fail(422, "Check your email and selections.");
  if (url) {
    try {
      if (!["http:", "https:"].includes(new URL(url).protocol)) throw Error();
    } catch {
      return fail(422, "Enter a valid website URL.");
    }
  }
  const ip = process.env.VERCEL
    ? request.headers.get("x-vercel-forwarded-for") || "unknown"
    : "local";
  const key = createHmac("sha256", process.env.RATE_LIMIT_SECRET!)
    .update(ip)
    .digest("hex");
  try {
    const limit = await fetch(process.env.UPSTASH_REDIS_REST_URL!, {
      method: "POST",
      headers: {
        Authorization: "Bearer " + process.env.UPSTASH_REDIS_REST_TOKEN,
        "Content-Type": "application/json",
      },
      body: JSON.stringify([
        "EVAL",
        "local n=redis.call('INCR',KEYS[1]); if n==1 then redis.call('EXPIRE',KEYS[1],3600) end; return n",
        1,
        "applications:" + key,
      ]),
      signal: AbortSignal.timeout(5000),
    });
    const count = (await limit.json()).result;
    if (!limit.ok || typeof count !== "number") throw Error();
    if (count > 5)
      return fail(429, "Too many attempts. Please try again in an hour.");
    const token = input.requestId;
    if (typeof token !== "string" || !/^[-a-f0-9]{36}$/i.test(token))
      return fail(422, "Reload the form and retry.");
    const sent = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + process.env.RESEND_API_KEY,
        "Content-Type": "application/json",
        "Idempotency-Key": token,
      },
      body: JSON.stringify({
        from: process.env.APPLICATION_FROM,
        to: [recipient],
        reply_to: email,
        subject: "Conditra Hacks membership application",
        text: fields.map((f, i) => f + ": " + (values[i] || "—")).join("\n\n"),
      }),
      signal: AbortSignal.timeout(10000),
    });
    if (!sent.ok || !(await sent.json()).id) throw Error();
    return Response.json({ accepted: true });
  } catch {
    return fail(
      503,
      "We couldn’t confirm delivery. Your answers are still here. Please retry.",
    );
  }
}
