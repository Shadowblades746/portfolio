import Image from "next/image";
import type { ReactNode } from "react";
import ExperienceTabs from "@/components/ExperienceTabs";
import MobileMenu from "@/components/MobileMenu";
import { Cross, Hex } from "@/components/Decor";
import {
  site,
  nav,
  ticker,
  stats,
  about,
  skills,
  experience,
  projects,
  education,
  mentoring,
  awards,
  type Project,
  type Tone,
} from "@/data/site";

const toneBg: Record<Tone, string> = {
  blush: "bg-blush",
  peach: "bg-peach",
  butter: "bg-butter",
  mint: "bg-mint",
  sky: "bg-sky",
  lilac: "bg-lilac",
};

const chip =
  "sticker-sm lift inline-flex items-center rounded-md px-5 py-2.5 font-mono text-sm font-bold uppercase tracking-wider";

function Ticker() {
  const row = (
    <ul className="flex shrink-0 items-center gap-8 pr-8">
      {ticker.map((t) => (
        <li key={t} className="flex items-center gap-8 whitespace-nowrap">
          <span>{t}</span>
          <Cross className="h-4 w-4 text-signal" />
        </li>
      ))}
    </ul>
  );
  return (
    <div
      role="region"
      aria-label="Highlights"
      className="overflow-hidden border-b-[2.5px] border-ink bg-ink py-3 font-mono text-sm font-medium uppercase tracking-wider text-paper"
    >
      <div className="marquee">
        {row}
        <div aria-hidden="true" className="marquee-dup flex">
          {row}
        </div>
      </div>
    </div>
  );
}

function Section({
  id,
  note,
  title,
  children,
}: {
  id: string;
  note: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="relative py-16 md:py-24"
    >
      <div className="mb-10">
        <p className="font-mono text-sm font-medium uppercase tracking-widest text-soft">
          {"// "}
          {note}
        </p>
        <h2
          id={`${id}-title`}
          className="mt-2 font-serif text-3xl uppercase leading-tight tracking-tight sm:text-5xl"
        >
          {title}
        </h2>
        <span
          aria-hidden="true"
          className="hazard mt-4 block h-3 w-40 border-[2.5px] border-ink"
        />
      </div>
      {children}
    </section>
  );
}

function ProjectCard({ project, i }: { project: Project; i: number }) {
  const href = project.links[0]?.href;
  return (
    <article className={`sticker rounded-xl p-6 sm:p-8 ${toneBg[project.tone]}`}>
      <div className="grid gap-6 md:grid-cols-[4rem_1fr_14rem] md:gap-8">
        <p
          aria-hidden="true"
          className="font-serif text-5xl leading-none text-signal [-webkit-text-stroke:2px_var(--ink)]"
        >
          {String(i + 1).padStart(2, "0")}
        </p>

        <div>
          {project.note ? (
            <p className="mb-3 inline-block -rotate-1 rounded-md border-2 border-ink bg-paper px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider">
              {project.note}
            </p>
          ) : null}
          <h3 className="font-serif text-2xl leading-tight sm:text-3xl">
            {href ? (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-[3px] underline-offset-4 hover:decoration-signal"
              >
                {project.title}
              </a>
            ) : (
              project.title
            )}
          </h3>
          <p className="mt-3 text-base">{project.summary}</p>
          <p className="mt-4 font-mono text-xs font-medium uppercase tracking-wider">
            {project.stack}
          </p>
        </div>

        <div className="flex flex-col justify-between gap-5 border-t-[2.5px] border-ink pt-5 md:border-l-[2.5px] md:border-t-0 md:pl-6 md:pt-0">
          {project.result ? (
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-widest">
                Result
              </p>
              <p className="mt-1 break-words font-serif text-2xl leading-tight">
                {project.result}
              </p>
              {project.resultNote ? (
                <p className="mt-1 text-sm">{project.resultNote}</p>
              ) : null}
            </div>
          ) : (
            <span aria-hidden="true" />
          )}
          <ul className="flex flex-wrap gap-3">
            {project.links.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title}: ${l.label}`}
                  className="sticker-sm lift inline-block rounded-md bg-paper px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-wider"
                >
                  {l.label} ↗
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}

function Rows({
  items,
}: {
  items: { title: string; detail: string; dates?: string }[];
}) {
  return (
    <div className="divide-y-2 divide-ink/20">
      {items.map((e) => (
        <article key={e.title} className="py-5 first:pt-0 last:pb-0">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
            <h4 className="text-lg font-bold leading-snug">{e.title}</h4>
            {e.dates ? (
              <p className="shrink-0 font-mono text-xs font-medium text-soft">
                {e.dates}
              </p>
            ) : null}
          </div>
          <p className="mt-2 text-base">{e.detail}</p>
        </article>
      ))}
    </div>
  );
}

function Panel({
  note,
  tone,
  children,
}: {
  note: string;
  tone: Tone;
  children: ReactNode;
}) {
  return (
    <div className={`sticker rounded-xl p-6 sm:p-8 ${toneBg[tone]}`}>
      <p className="mb-5 font-mono text-sm font-bold uppercase tracking-widest">
        {"// "}
        {note}
      </p>
      {children}
    </div>
  );
}

export default function Home() {
  return (
    <div className="overflow-x-clip">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-30 focus:bg-ink focus:px-3 focus:py-2 focus:text-paper"
      >
        Skip to content
      </a>

      <header className="fixed inset-x-0 top-0 z-20 h-16 border-b-[2.5px] border-ink bg-paper">
        <div className="mx-auto flex h-full max-w-5xl items-center justify-between px-6 sm:px-10">
          <a href="#top" className="font-serif text-xl uppercase tracking-tight">
            Emad<span className="text-signal">.</span>
          </a>

          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-7 font-mono text-xs font-bold uppercase tracking-wider">
              {nav.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="underline-offset-8 hover:underline hover:decoration-signal hover:decoration-[3px]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={site.cv}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sticker-sm lift rounded-md bg-signal px-4 py-2"
                >
                  CV (PDF)
                </a>
              </li>
            </ul>
          </nav>

          <MobileMenu items={nav} cv={site.cv} />
        </div>
      </header>

      <div id="top" className="pt-16">
        <Ticker />

        <div className="mx-auto max-w-5xl px-6 sm:px-10">
          <main id="main">
            <section
              aria-label="Introduction"
              className="relative pb-12 pt-14 sm:pt-24"
            >
              <Cross className="absolute right-2 top-8 hidden h-12 w-12 rotate-12 text-signal sm:block" />
              <Cross className="absolute right-24 top-28 hidden h-7 w-7 text-sky sm:block" />
              <Hex className="absolute right-6 top-48 hidden h-12 w-12 text-mint sm:block" />

              <p className="sticker-sm mb-6 inline-block -rotate-2 rounded-md bg-butter px-4 py-1.5 font-mono text-sm font-bold uppercase tracking-widest">
                {"// hi, I'm"}
              </p>
              <h1 className="font-serif text-[2.5rem] uppercase leading-[0.95] tracking-tight sm:text-7xl md:text-8xl">
                Emad{" "}
                <span className="inline-block -rotate-1 rounded-md bg-signal px-3">
                  Riyaz
                </span>{" "}
                Ahamed
              </h1>
              <p className="mt-6 text-2xl font-bold leading-snug text-soft sm:text-3xl">
                {site.tagline}
              </p>
              <p className="mt-6 max-w-xl text-lg">{site.intro}</p>

              <ul className="mt-9 flex flex-wrap gap-4">
                <li>
                  <a href={`mailto:${site.email}`} className={`${chip} bg-butter`}>
                    Email
                  </a>
                </li>
                <li>
                  <a
                    href={site.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${chip} bg-blush`}
                  >
                    GitHub ↗
                  </a>
                </li>
                <li>
                  <a
                    href={site.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${chip} bg-sky`}
                  >
                    LinkedIn ↗
                  </a>
                </li>
                <li>
                  <a
                    href={site.cv}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${chip} bg-mint`}
                  >
                    CV (PDF)
                  </a>
                </li>
              </ul>

              <ul className="mt-16 grid gap-6 sm:grid-cols-3">
                {stats.map((s, i) => (
                  <li
                    key={s.value}
                    className={`sticker rounded-xl p-6 ${toneBg[s.tone]} ${
                      i === 1 ? "sm:rotate-1" : "sm:-rotate-1"
                    }`}
                  >
                    <p className="font-serif text-2xl leading-tight sm:text-3xl">
                      {s.value}
                    </p>
                    <p className="mt-3 text-sm">{s.label}</p>
                  </li>
                ))}
              </ul>
            </section>

            <Section id="about" note="a little about me" title="About">
              <div
                className={
                  site.photo ? "grid gap-12 md:grid-cols-[3fr_2fr]" : "max-w-2xl"
                }
              >
                <div>
                  <div className="space-y-5 text-base">
                    {about.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                  <div className="mt-10 space-y-7">
                    {skills.map((s) => (
                      <div key={s.label}>
                        <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-soft">
                          {s.label}
                        </h3>
                        <ul className="mt-3 flex flex-wrap gap-2.5">
                          {s.items.map((item) => (
                            <li
                              key={item}
                              className={`sticker-sm rounded-md px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider ${toneBg[s.tone]}`}
                            >
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                {site.photo ? (
                  <figure className="mx-auto w-full max-w-xs rotate-2 self-start md:mx-0">
                    <div className="sticker bg-white p-3 pb-10">
                      <div className="relative aspect-square">
                        <Image
                          src={site.photo}
                          alt="Emad Riyaz Ahamed"
                          fill
                          sizes="(min-width: 768px) 320px, 80vw"
                          className="object-cover grayscale"
                        />
                      </div>
                    </div>
                    <figcaption className="-mt-8 text-center font-mono text-sm font-bold uppercase tracking-widest">
                      {"// that's me"}
                    </figcaption>
                  </figure>
                ) : null}
              </div>
            </Section>

            <Section
              id="experience"
              note="the day job, mostly"
              title="Experience"
            >
              <ExperienceTabs jobs={experience} />
            </Section>

            <Section id="projects" note="things I made" title="Projects">
              <div className="space-y-8">
                {projects.map((p, i) => (
                  <ProjectCard key={p.title} project={p} i={i} />
                ))}
              </div>
            </Section>

            <Section
              id="education"
              note="the official bits"
              title="Education & more"
            >
              <div className="grid gap-8 md:grid-cols-2">
                <div className="space-y-8">
                  <Panel note="school" tone="sky">
                    <Rows items={education} />
                  </Panel>
                  <Panel note="awards" tone="butter">
                    <Rows items={awards} />
                  </Panel>
                </div>
                <Panel note="mentoring & leading" tone="mint">
                  <Rows items={mentoring} />
                </Panel>
              </div>
            </Section>

            <section
              id="contact"
              aria-labelledby="contact-title"
              className="py-16 md:py-24"
            >
              <div className="sticker relative rounded-xl bg-lilac p-8 text-center sm:p-14">
                <Cross className="absolute left-6 top-6 hidden h-9 w-9 -rotate-12 text-signal sm:block" />
                <Hex className="absolute bottom-8 right-8 hidden h-12 w-12 text-butter sm:block" />
                <p className="font-mono text-sm font-bold uppercase tracking-widest">
                  {"// what's next?"}
                </p>
                <h2
                  id="contact-title"
                  className="mt-2 font-serif text-4xl uppercase leading-tight sm:text-6xl"
                >
                  Say hi
                </h2>
                <p className="mx-auto mt-5 max-w-lg text-lg">
                  Email is the quickest way to reach me. I&rsquo;m glad to talk
                  about the projects above, my placement year, or applying for
                  placements at Sheffield.
                </p>
                <a
                  href={`mailto:${site.email}`}
                  className={`${chip} mt-9 bg-signal`}
                >
                  {site.email}
                </a>
              </div>
            </section>
          </main>

          <footer className="pb-10 text-center font-mono text-xs uppercase tracking-wider text-soft">
            © 2026 {site.name} · built with Next.js, Tailwind and Geist
          </footer>
        </div>
      </div>
    </div>
  );
}