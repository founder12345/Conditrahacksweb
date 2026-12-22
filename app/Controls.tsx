"use client";
import { useState, useRef } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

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
      <a className="btn small" href="/apply" onClick={() => set(false)}>
        Apply <ArrowUpRight size={17} />
      </a>
    </nav>
  );
}
