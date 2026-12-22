"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import { areas, interests, years, recipient } from "./settings";
export default function Form({
  open,
  retention,
}: {
  open: boolean;
  retention: string;
}) {
  const [state, set] = useState<"ready" | "pending" | "sent">("ready");
  const [error, setError] = useState("");
  const attempt = useRef({ data: "", id: "" });
  if (state === "sent")
    return (
      <section className="receipt" role="status">
        <h2>Application received.</h2>
        <p>
          Thank you for telling us about yourself. Our team will review your
          answers and use your email for any follow-up.
        </p>
        <Link href="/">Back to Conditra Hacks ↗</Link>
      </section>
    );
  return (
    <form
      className="application"
      onSubmit={async (e) => {
        e.preventDefault();
        if (!open || state === "pending") return;
        const data = Object.fromEntries(new FormData(e.currentTarget));
        const snapshot = JSON.stringify(data);
        if (snapshot !== attempt.current.data)
          attempt.current = { data: snapshot, id: crypto.randomUUID() };
        set("pending");
        setError("");
        try {
          const res = await fetch("/api/applications", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ ...data, requestId: attempt.current.id }),
          });
          const result = await res.json();
          if (!res.ok || !result.accepted)
            throw Error(result.error || "Please try again.");
          set("sent");
        } catch (err) {
          setError(err instanceof Error ? err.message : "Please try again.");
          set("ready");
        }
      }}
    >
      {!open && (
        <p className="notice">
          Applications are currently paused. You can preview the questions
          below.
        </p>
      )}
      <fieldset disabled={!open || state === "pending"}>
        <legend>About you</legend>
        <div className="fields">
          <label>
            Full name
            <input name="name" autoComplete="name" required maxLength={120} />
          </label>
          <label>
            Email address
            <input
              name="email"
              type="email"
              autoComplete="email"
              required
              maxLength={254}
            />
          </label>
          {(
            [
              ["School year", "year", years],
              ["Area within Île-de-France", "area", areas],
              ["Primary interest", "interest", interests],
            ] as const
          ).map(([label, key, options]) => (
            <label key={key}>
              {label}
              <select name={key} required defaultValue="">
                <option disabled value="">
                  Select an option
                </option>
                {options.map((x) => (
                  <option key={x}>{x}</option>
                ))}
              </select>
            </label>
          ))}
        </div>
        <label>
          Why do you want to join Conditra Hacks?
          <textarea name="motivation" rows={3} required maxLength={1200} />
        </label>
        <label>
          What have you built or worked on? (optional)
          <textarea name="work" rows={2} maxLength={1200} />
        </label>
        <label>
          GitHub, portfolio or LinkedIn URL (optional)
          <input type="url" pattern="https?://.+" name="url" maxLength={500} />
        </label>
        <div hidden>
          <label>
            Website
            <input name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
      </fieldset>
      <p className="fine">
        Your answers are emailed to the Conditra Hacks team for membership
        review and follow-up. Please leave out private details. {retention} For
        deletion, <a href={"mailto:" + recipient}>contact the team</a>.
      </p>
      {error && <p role="alert">{error}</p>}
      <button className="btn" disabled={!open || state === "pending"}>
        {state === "pending" ? "Sending…" : "Submit application ↗"}
      </button>
    </form>
  );
}
