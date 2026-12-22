import "server-only";
export function applicationsOpen() {
  return Boolean(
    process.env.RESEND_API_KEY &&
    process.env.APPLICATION_FROM &&
    process.env.UPSTASH_REDIS_REST_URL &&
    process.env.UPSTASH_REDIS_REST_TOKEN &&
    process.env.RATE_LIMIT_SECRET &&
    process.env.REVIEW_APPROVED === "true" &&
    process.env.RETENTION_NOTICE?.trim(),
  );
}
