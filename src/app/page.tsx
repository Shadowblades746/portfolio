import type { ReactNode } from "react";
import {
  site,
  experience,
  projects,
  education,
  mentoring,
  awards,
} from "@/data/site";

const link =
  "underline decoration-faint underline-offset-4 transition-colors duration-150 hover:text-ember hover:decoration-ember";

function External({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  const isWeb = href.startsWith("http");
  return (
    <a
      href={href}
      className={link}
      {...(isWeb ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
      {isWeb ? (
        <span aria-hidden="true" className="ml-1 text-faint">
          ↗
        </span>
      ) : null}
    </a>
  );
}

function Section({
  id,
  index,
  title,
  children,
}: {
  id: string;
  index: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section
      aria-labelledby={id}
      className="grid gap-6 border-t border-rule py-14 md:grid-cols-[11rem_1fr] md:gap-12 md:py-20"
    >
      <h2
        id={id}
        className="font-serif text-3xl italic leading-none tracking-tight text-foreground md:sticky md:top-10 md:self-start"
      >
        {title}
        <span
          aria-hidden="true"
          className="mt-3 block font-mono text-xs not-italic tracking-[0.18em] text-ember"
        >
          {index}
        </span>
      </h2>
      <div className="divide-y divide-rule">{children}</div>
    </section>
  );
}

function Meta({ children }: { children: ReactNode }) {
  return (
    <p className="shrink-0 font-mono text-xs text-muted sm:text-right">
      {children}
    </p>
  );
}

const body = "text-base leading-8 text-muted";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-10 focus:bg-foreground focus:px-3 focus:py-2 focus:text-background"
      >
        Skip to content
      </a>

      <div className="mx-auto max-w-4xl px-6 sm:px-10">
        <header className="pb-16 pt-20 sm:pb-24 sm:pt-32">
          <h1 className="font-serif text-5xl font-normal leading-[1.02] tracking-[-0.02em] sm:text-7xl">
            Emad Riyaz
            <br />
            <span className="italic text-ember">Ahamed</span>
          </h1>
          <p className="mt-10 max-w-xl font-serif text-xl leading-9 text-foreground sm:text-2xl sm:leading-10">
            {site.intro}
          </p>
          <nav aria-label="Contact and profiles" className="mt-10">
            <ul className="flex flex-wrap gap-x-8 gap-y-2 text-[15px] text-muted">
              {site.links.map((l) => (
                <li key={l.label}>
                  <External href={l.href}>{l.label}</External>
                </li>
              ))}
            </ul>
          </nav>
        </header>

        <main id="main">
          <Section id="experience" index="01" title="Experience">
            {experience.map((e) => (
              <article key={e.role + e.org} className="py-9 first:pt-0 last:pb-0">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                  <h3 className="font-serif text-xl leading-snug">{e.role}</h3>
                  <Meta>{e.dates}</Meta>
                </div>
                <p className="mt-1 text-sm text-muted">
                  {e.org} · {e.place}
                </p>
                <ul className={`mt-5 space-y-2 ${body}`}>
                  {e.bullets.map((b) => (
                    <li
                      key={b}
                      className="relative pl-6 before:absolute before:left-0 before:text-ember before:content-['–']"
                    >
                      {b}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </Section>

          <Section id="projects" index="02" title="Projects">
            {projects.map((p, i) => (
              <article
                key={p.title}
                className="grid grid-cols-[2.5rem_1fr] py-9 first:pt-0 last:pb-0"
              >
                <span
                  aria-hidden="true"
                  className="pt-1.5 font-mono text-xs text-ember"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                    <h3 className="font-serif text-xl leading-snug">
                      {p.links[0] ? (
                        <External href={p.links[0].href}>{p.title}</External>
                      ) : (
                        p.title
                      )}
                    </h3>
                    {p.note ? <Meta>{p.note}</Meta> : null}
                  </div>
                  <p className={`mt-3 ${body}`}>{p.summary}</p>
                  <p className="mt-3 font-mono text-xs text-faint">{p.stack}</p>
                  {p.links.length > 1 ? (
                    <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted">
                      {p.links.map((l) => (
                        <li key={l.label}>
                          <External href={l.href}>{l.label}</External>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </article>
            ))}
          </Section>

          <Section id="education" index="03" title="Education">
            {education.map((e) => (
              <article key={e.title} className="py-7 first:pt-0 last:pb-0">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                  <h3 className="font-serif text-xl leading-snug">{e.title}</h3>
                  <Meta>{e.dates}</Meta>
                </div>
                <p className={`mt-2 ${body}`}>{e.detail}</p>
              </article>
            ))}
          </Section>

          <Section id="mentoring" index="04" title="Mentoring">
            {mentoring.map((m) => (
              <article key={m.title} className="py-7 first:pt-0 last:pb-0">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                  <h3 className="font-serif text-xl leading-snug">{m.title}</h3>
                  <Meta>{m.dates}</Meta>
                </div>
                <p className={`mt-2 ${body}`}>{m.detail}</p>
              </article>
            ))}
          </Section>

          <Section id="awards" index="05" title="Awards">
            {awards.map((a) => (
              <article key={a.title} className="py-6 first:pt-0 last:pb-0">
                <h3 className="font-serif text-xl leading-snug">{a.title}</h3>
                <p className="mt-1 text-base text-muted">{a.detail}</p>
              </article>
            ))}
          </Section>
        </main>

        <footer className="flex flex-col gap-2 border-t border-rule py-12 text-sm text-muted sm:flex-row sm:justify-between">
          <a href={`mailto:${site.email}`} className={link}>
            {site.email}
          </a>
          <p>© 2026 {site.name}</p>
        </footer>
      </div>
    </>
  );
}