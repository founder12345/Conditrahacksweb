import Link from "next/link";
import Image from "next/image";
import Form from "./Form";
import { applicationsOpen } from "./availability";
export const metadata = {
  title: "Apply to join | Conditra Hacks",
  description:
    "Apply to the Paris high school builder collective in about three minutes.",
  alternates: { canonical: "/apply" },
};
export default function ApplyPage() {
  return (
    <>
      <header>
        <div className="wrap flex items-center justify-between">
          <Link href="/" className="brand">
            <Image src="/mark.svg" alt="" width={46} height={44} />
            Conditra Hacks
          </Link>
          <Link href="/">Back to home ↗</Link>
        </div>
      </header>
      <main className="wrap apply-layout">
        <div>
          <div className="label">Membership application</div>
          <h1>
            Apply to <em>join.</em>
          </h1>
          <p>
            Tell us what you’re curious about and what you’d like to build with
            other students in Île-de-France.
          </p>
          <small>About 3 minutes · Paris & Île-de-France</small>
        </div>
        <Form
          open={applicationsOpen()}
          retention={process.env.RETENTION_NOTICE || ""}
        />
      </main>
    </>
  );
}
