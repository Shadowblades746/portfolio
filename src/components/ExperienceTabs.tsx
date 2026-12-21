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
    <div className="md:grid md:grid-cols-[13rem_1fr] md:gap-8">
      <div
        role="tablist"
        aria-label="Places I've worked"
        className="mb-6 flex gap-3 overflow-x-auto pb-3 pr-2 md:mb-0 md:flex-col md:overflow-visible md:pb-0"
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
              className={`sticker-sm whitespace-nowrap rounded-xl px-4 py-3 text-left font-mono text-sm font-medium transition-colors duration-150 ${
                selected ? "bg-butter" : "bg-paper hover:bg-blush"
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
          className="sticker rounded-3xl bg-white p-6 sm:p-8"
        >
          <h3 className="font-serif text-2xl leading-snug sm:text-3xl">
            {job.role}
          </h3>
          <p className="mt-1 text-lg font-medium">{job.org}</p>
          <p className="mt-2 font-mono text-xs text-soft">
            {job.dates} · {job.place}
          </p>
          <ul className="mt-6 space-y-3 text-base">
            {job.bullets.map((b) => (
              <li
                key={b}
                className="relative pl-8 before:absolute before:left-0 before:top-0 before:content-['✦']"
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