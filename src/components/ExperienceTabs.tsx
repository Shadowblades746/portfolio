"use client";

import { useRef, useState, type KeyboardEvent } from "react";

type Job = {
  tab: string;
  role: string;
  org: string;
  place: string;
  dates: string;
  bullets: string[];
};

export default function ExperienceTabs({ jobs }: { jobs: Job[] }) {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(e: KeyboardEvent<HTMLButtonElement>, i: number) {
    let next = i;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      next = (i + 1) % jobs.length;
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      next = (i - 1 + jobs.length) % jobs.length;
    } else if (e.key === "Home") {
      next = 0;
    } else if (e.key === "End") {
      next = jobs.length - 1;
    } else {
      return;
    }
    e.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  }

  return (
    <div className="md:grid md:grid-cols-[12rem_1fr] md:gap-10">
      <div
        role="tablist"
        aria-label="Places I've worked"
        className="mb-8 flex overflow-x-auto border-b border-rule md:mb-0 md:flex-col md:overflow-visible md:border-b-0 md:border-l"
      >
        {jobs.map((job, i) => {
          const selected = i === active;
          return (
            <button
              key={job.tab}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              id={`tab-${i}`}
              role="tab"
              type="button"
              aria-selected={selected}
              aria-controls={`panel-${i}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={`-mb-px whitespace-nowrap border-b-2 px-5 py-3 text-left font-mono text-sm transition-colors duration-150 md:mb-0 md:-ml-px md:border-b-0 md:border-l-2 ${
                selected
                  ? "border-ember bg-surface text-ember"
                  : "border-transparent text-muted hover:bg-surface hover:text-ember"
              }`}
            >
              {job.tab}
            </button>
          );
        })}
      </div>

      {jobs.map((job, i) => (
        <div
          key={job.tab}
          id={`panel-${i}`}
          role="tabpanel"
          aria-labelledby={`tab-${i}`}
          hidden={i !== active}
        >
          <h3 className="text-xl font-semibold leading-snug">
            {job.role}
            <span className="text-ember"> @ {job.org}</span>
          </h3>
          <p className="mt-2 font-mono text-xs text-muted">
            {job.dates} · {job.place}
          </p>
          <ul className="mt-6 space-y-3 text-base leading-7 text-slate">
            {job.bullets.map((b) => (
              <li
                key={b}
                className="relative pl-7 before:absolute before:left-0 before:top-[0.1em] before:text-ember before:content-['▹']"
              >
                {b}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}