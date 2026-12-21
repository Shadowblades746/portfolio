"use client";

import { useEffect, useState } from "react";

type Item = { id: string; label: string; n: string };

export default function MobileMenu({ items, cv }: { items: Item[]; cv: string }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-nav"
        onClick={() => setOpen((o) => !o)}
        className="font-mono text-sm text-ember"
      >
        {open ? "Close" : "Menu"}
      </button>

      {open ? (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="absolute inset-x-0 top-16 border-b border-rule bg-background px-6 py-8"
        >
          <ul className="space-y-5">
            {items.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={() => setOpen(false)}
                  className="text-2xl font-semibold"
                >
                  <span className="mr-3 font-mono text-sm font-normal text-ember">
                    {item.n}.
                  </span>
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={cv}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block border border-ember px-5 py-3 font-mono text-sm text-ember"
              >
                Resume
              </a>
            </li>
          </ul>
        </nav>
      ) : null}
    </div>
  );
}