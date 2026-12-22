"use client";

import { useEffect, useState } from "react";

type Item = { id: string; label: string };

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
        className="sticker-sm rounded-md bg-signal px-4 py-1.5 font-mono text-sm font-bold uppercase tracking-wider"
      >
        {open ? "Close" : "Menu"}
      </button>

      {open ? (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="absolute inset-x-0 top-16 border-b-[2.5px] border-ink bg-paper px-6 py-8"
        >
          <ul className="space-y-5">
            {items.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={() => setOpen(false)}
                  className="font-serif text-3xl uppercase"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={cv}
                target="_blank"
                rel="noopener noreferrer"
                className="sticker-sm inline-block rounded-md bg-butter px-5 py-2 font-mono text-sm font-bold uppercase tracking-wider"
              >
                CV (PDF)
              </a>
            </li>
          </ul>
        </nav>
      ) : null}
    </div>
  );
}