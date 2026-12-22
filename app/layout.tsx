import "@fontsource-variable/inter/index.css";
import "./style.css";
import { origin } from "./site";
export const metadata = {
  metadataBase: new URL(origin),
  title: "Conditra Hacks — The Most Cracked High Schoolers in Paris",
  description:
    "A student-led collective bringing together ambitious high school builders across Paris to compete in hackathons, build technology and explore entrepreneurship.",
  icons: { icon: "/mark.svg" },
  alternates: { canonical: "/" },
  twitter: { card: "summary_large_image" },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
