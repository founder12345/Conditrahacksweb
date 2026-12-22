import "@fontsource-variable/inter/index.css";
import "./style.css";
import type { Metadata } from "next";
import { origin, home, title, description } from "./seo";
export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title,
  description,
  icons: { icon: "/mark.svg" },
  alternates: { canonical: home },
  openGraph: {
    type: "website",
    siteName: "Conditra Hacks",
    url: home,
    title,
    description,
  },
  twitter: { card: "summary_large_image", title, description },
  robots:
    process.env.VERCEL_ENV === "preview"
      ? { index: false }
      : {
          index: true,
          follow: true,
          googleBot: { "max-image-preview": "large" },
        },
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
