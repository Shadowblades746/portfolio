import type { ReactNode } from "react";
import MobileMenu from "@/components/MobileMenu";
import {
  site,
  nav,
  stats,
  skills,
  experience,
  projects,
  education,
  mentoring,
  awards,
  type Project,
  type Tone,
} from "@/data/site";

const toneBg: Record<Tone | "paper", string> = {
  blush: "bg-blush",
  peach: "bg-peach",
  butter: "bg-butter",
  mint: "bg-mint",
  sky: "bg-sky",
  lilac: "bg-lilac",
  paper: "bg-paper",
};

const chip =
  "sticker-sm lift inline-flex items-center rounded-md px-5 py-2.5 font-mono text-sm font-bold uppercase tracking-wider";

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
      className="py-14 md:py-20"
    >
      <div className="mb-8">
        <p className="font-mono text-sm font-medium uppercase tracking-widest text-soft">
          {"// "}
          {note}
        </p>
        <h2
          id={`${id}-title`}
          className="mt-2 font-serif text-3xl leading-tight tracking-tight sm:text-4xl"
        >
          {title}
        </h2>
        <span aria-hidden="true" className="mt-3 block h-1 w-16 bg-signal" />
      </div>
      {children}
    </section>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const href = project.links[0]?.href;
  return (
    <article className={`sticker rounded-xl p-6 sm:p-8 ${toneBg[project.tone]}`}>
      <div className="grid gap-6 md:grid-cols-[1fr_14rem] md:gap-8">
        <div>
          {project.note ? (
            <p className="mb-3 inline-block rounded-md border-2 border-ink bg-paper px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider">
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
          <ul className="mt-4 space-y-2 text-base">
            {project.highlights.map((h) => (
              <li
                key={h}
                className="relative pl-6 before:absolute before:left-0 before:top-0 before:font-bold before:text-signal before:content-['▸']"
              >
                {h}
              </li>
            ))}
          </ul>
          <p className="mt-5 font-mono text-xs font-medium uppercase tracking-wider">
            {project.stack}
          </p>
        </div>

        <div className="flex flex-col justify-between gap-5 border-t-2 border-ink pt-5 md:border-l-2 md:border-t-0 md:pl-6 md:pt-0">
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

      <header className="fixed inset-x-0 top-0 z-20 h-16 border-b-2 border-ink bg-paper">
        <div className="mx-auto flex h-full max-w-5xl items-center justify-between px-6 sm:px-10">
          <a href="#top" className="font-serif text-xl tracking-tight">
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
        <div className="mx-auto max-w-5xl px-6 sm:px-10">
          <main id="main">
            <section aria-label="Introduction" className="pb-8 pt-14 sm:pt-20">
              {site.seeking ? (
                <p className="sticker-sm mb-6 inline-block rounded-md bg-mint px-4 py-1.5 font-mono text-sm font-bold uppercase tracking-wider">
                  {site.seeking}
                </p>
              ) : (
                <p className="mb-6 font-mono text-sm font-medium uppercase tracking-widest text-soft">
                  {"// software engineering placement student"}
                </p>
              )}
              <h1 className="font-serif text-[2.5rem] leading-[0.98] tracking-tight sm:text-7xl md:text-8xl">
                Emad{" "}
                <span className="inline-block rounded-md bg-signal px-3">
                  Riyaz
                </span>{" "}
                Ahamed
              </h1>
              <p className="mt-6 text-2xl font-bold leading-snug sm:text-3xl">
                {site.tagline}
              </p>
              <p className="mt-5 max-w-2xl text-lg text-soft">{site.intro}</p>

              <ul className="mt-8 flex flex-wrap gap-4">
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

              <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {stats.map((s) => (
                  <li
                    key={s.value}
                    className={`sticker rounded-xl p-5 ${toneBg[s.tone]}`}
                  >
                    <p className="font-serif text-2xl leading-tight">
                      {s.value}
                    </p>
                    <p className="mt-3 text-sm">{s.label}</p>
                  </li>
                ))}
              </ul>
            </section>

            <Section id="experience" note="experience" title="Where I've worked">
              <div className="space-y-6">
                {experience.map((e) => (
                  <article
                    key={e.role + e.org}
                    className={`sticker rounded-xl p-6 sm:p-8 ${toneBg[e.tone]}`}
                  >
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                      <h3 className="font-serif text-xl leading-snug sm:text-2xl">
                        {e.role}
                      </h3>
                      <p className="shrink-0 font-mono text-xs font-medium">
                        {e.dates}
                      </p>
                    </div>
                    <p className="mt-1 text-lg font-bold">
                      {e.org}
                      <span className="font-normal text-soft"> · {e.place}</span>
                    </p>
                    <ul className="mt-5 space-y-3 text-base">
                      {e.bullets.map((b) => (
                        <li
                          key={b}
                          className="relative pl-6 before:absolute before:left-0 before:top-0 before:font-bold before:text-signal before:content-['▸']"
                        >
                          {b}
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </Section>

            <Section id="projects" note="projects" title="What I've built">
              <div className="space-y-8">
                {projects.map((p) => (
                  <ProjectCard key={p.title} project={p} />
                ))}
              </div>
            </Section>

            <Section id="skills" note="skills" title="What I work with">
              <div className="space-y-7">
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
            </Section>

            <Section id="education" note="education & more" title="Background">
              <div className="grid gap-8 md:grid-cols-2">
                <div className="space-y-8">
                  <Panel note="education" tone="sky">
                    <Rows items={education} />
                  </Panel>
                  <Panel note="awards" tone="butter">
                    <Rows items={awards} />
                  </Panel>
                </div>
                <Panel note="mentoring & leadership" tone="mint">
                  <Rows items={mentoring} />
                </Panel>
              </div>
            </Section>

            <section
              id="contact"
              aria-labelledby="contact-title"
              className="py-14 md:py-20"
            >
              <div className="sticker rounded-xl bg-lilac p-8 sm:p-12">
                <p className="font-mono text-sm font-bold uppercase tracking-widest">
                  {"// contact"}
                </p>
                <h2
                  id="contact-title"
                  className="mt-2 font-serif text-3xl leading-tight sm:text-5xl"
                >
                  Get in touch
                </h2>
                <p className="mt-4 max-w-xl text-lg">
                  Email is the quickest way to reach me. I&rsquo;m glad to talk
                  about the projects above, my placement year, or applying for
                  placements at Sheffield.
                </p>
                <ul className="mt-8 flex flex-wrap gap-4">
                  <li>
                    <a
                      href={`mailto:${site.email}`}
                      className={`${chip} bg-signal normal-case tracking-normal`}
                    >
                      {site.email}
                    </a>
                  </li>
                  <li>
                    <a
                      href={site.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${chip} bg-paper`}
                    >
                      GitHub ↗
                    </a>
                  </li>
                  <li>
                    <a
                      href={site.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${chip} bg-paper`}
                    >
                      LinkedIn ↗
                    </a>
                  </li>
                </ul>
              </div>
            </section>
          </main>

          <footer className="pb-10 text-center font-mono text-xs uppercase tracking-wider text-soft">
            © 2026 {site.name}
          </footer>
        </div>
      </div>
    </div>
  );
}