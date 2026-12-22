"use client";
import { useState, useRef } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { interests } from "./site";
export function Navigation() {
  const [open, set] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  return (
    <nav
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          set(false);
          toggle.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) set(false);
      }}
    >
      <button
        ref={toggle}
        className="md:hidden"
        aria-label="Toggle navigation"
        aria-expanded={open}
        aria-controls="links"
        onClick={() => set(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
      <div
        id="links"
        className={open ? "shown" : ""}
        onClick={() => set(false)}
      >
        {["About", "What we build", "Our vision", "FAQ"].map((item, i) => (
          <a key={item} href={"#" + ["about", "build", "vision", "faq"][i]}>
            {item}
          </a>
        ))}
      </div>
      <a className="btn small" href="#apply" onClick={() => set(false)}>
        Apply <ArrowUpRight size={17} />
      </a>
    </nav>
  );
}
export function Apply({
  email = "",
  retention = "",
}: {
  email?: string;
  retention?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button className="btn" onClick={() => ref.current?.showModal()}>
        Apply to Conditra Hacks <ArrowUpRight size={18} />
      </button>
      <dialog ref={ref} aria-labelledby="formtitle">
        <button
          aria-label="Close application"
          className="float-right"
          onClick={() => ref.current?.close()}
        >
          <X />
        </button>
        <h3 id="formtitle">Join Conditra Hacks</h3>
        {email ? (
          <>
            <p>
              We review your ideas, motivation and approach to teamwork. Your
              email app will open a draft for you to check and send.
            </p>
            <form
              method="dialog"
              onSubmit={(e) => {
                e.preventDefault();
                const data = new FormData(e.currentTarget);
                const body = Array.from(
                  data,
                  ([k, v]) => k + ": " + String(v).trim(),
                ).join("\n\n");
                window.location.href =
                  "mailto:" +
                  email +
                  "?subject=Conditra%20Hacks%20application&body=" +
                  encodeURIComponent(body);
              }}
            >
              <label>
                First name
                <input
                  name="First name"
                  autoComplete="given-name"
                  maxLength={50}
                  pattern=".*\S.*"
                  required
                />
              </label>
              <label>
                Contact email
                <input
                  name="Email"
                  type="email"
                  autoComplete="email"
                  maxLength={120}
                  required
                />
              </label>
              <label className="check">
                <input
                  type="checkbox"
                  name="High school student in or around Paris"
                  value="Yes"
                  required
                />
                I’m a high school student in or around Paris.
              </label>
              <label>
                Area of interest
                <select name="Interest" required defaultValue="">
                  <option disabled value="">
                    Choose one
                  </option>
                  {interests.map((x) => (
                    <option key={x}>{x}</option>
                  ))}
                </select>
              </label>
              <label>
                Short introduction
                <textarea
                  name="Introduction"
                  required
                  maxLength={300}
                  onChange={checkText}
                />
              </label>
              <label>
                Project or portfolio link (optional)
                <input
                  name="Portfolio"
                  type="url"
                  pattern="https?://.+"
                  maxLength={200}
                />
              </label>
              <label>
                Why do you want to join?
                <textarea
                  name="Motivation"
                  required
                  maxLength={400}
                  onChange={checkText}
                />
              </label>
              <p>
                Only include what’s requested. Leave out sensitive information.
                The website stores nothing. If you send the draft, Conditra
                Hacks uses your email for review and follow-up. {retention}{" "}
                Contact the inbox below for deletion.
              </p>
              <button className="btn">
                Open email draft <ArrowUpRight size={18} />
              </button>
              <p>
                Or email the same answers to{" "}
                <a href={"mailto:" + email}>{email}</a>.
              </p>
            </form>
          </>
        ) : (
          <p>
            Applications are not open yet. When they open, we’ll ask for a short
            introduction, your interests and why you’d like to join. No
            portfolio is required.
          </p>
        )}
      </dialog>
    </>
  );
}
function checkText(e: React.ChangeEvent<HTMLTextAreaElement>) {
  e.target.setCustomValidity(
    e.target.value.trim() ? "" : "Please write a short answer.",
  );
}
