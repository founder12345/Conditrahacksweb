export const origin =
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL
    : "http://localhost:3000");
export const interests = [
  "Software engineering",
  "Artificial intelligence",
  "Product design",
  "Robotics and hardware",
  "Entrepreneurship",
  "Growth and strategy",
];
