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
  "transition-colors duration-100 hover:text-foreground underline decoration-faint underline-offset-4 hover:decoration-foreground";

function External({
  href,
  children,
  className = "",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  const isWeb = href.startsWith("http");
  return (
    <a
      href={href}
      className={`${link} ${className}`}
      {...(isWeb ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
      {isWeb ? (
        <span aria-hidden="true" className="ml-1 text-muted no-underline">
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
      className="grid gap-6 border-t border-rule py-12 md:grid-cols-[10rem_1fr] md:gap-10 md:py-16"
    >
      <h2
        id={id}
        className="font-mono text-xs uppercase tracking-[0.18em] text-muted md:sticky md:top-10 md:self-start"
      >
        <span aria-hidden="true" className="mr-3 text-faint">
          {index}
        </span>
        {title}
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
        <header className="pb-16 pt-16 sm:pb-24 sm:pt-28">
          <h1 className="text-5xl font-semibold leading-[0.95] tracking-[-0.045em] sm:text-7xl">
            Emad Riyaz
            <br />
            Ahamed
          </h1>
          <p className="mt-10 max-w-xl text-lg leading-relaxed text-foreground sm:text-xl">
            {site.intro}
          </p>
          <nav aria-label="Contact and profiles" className="mt-10">
            <ul className="flex flex-wrap gap-x-7 gap-y-2 text-sm text-muted">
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
              <article key={e.role + e.org} className="py-8 first:pt-0 last:pb-0">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                  <h3 className="text-lg font-medium leading-snug tracking-tight">
                    {e.role}
                  </h3>
                  <Meta>{e.dates}</Meta>
                </div>
                <p className="mt-1 text-sm text-muted">
                  {e.org} · {e.place}
                </p>
                <ul className="mt-4 space-y-2 text-[15px] leading-relaxed text-muted">
                  {e.bullets.map((b) => (
                    <li
                      key={b}
                      className="relative pl-5 before:absolute before:left-0 before:text-faint before:content-['–']"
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
                className="grid grid-cols-[2.25rem_1fr] py-8 first:pt-0 last:pb-0"
              >
                <span
                  aria-hidden="true"
                  className="pt-1 font-mono text-xs text-faint"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                    <h3 className="text-lg font-medium leading-snug tracking-tight">
                      {p.links[0] ? (
                        <External href={p.links[0].href}>{p.title}</External>
                      ) : (
                        p.title
                      )}
                    </h3>
                    {p.note ? <Meta>{p.note}</Meta> : null}
                  </div>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">
                    {p.summary}
                  </p>
                  <p className="mt-3 font-mono text-xs text-muted">
                    {p.stack}
                  </p>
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
              <article key={e.title} className="py-6 first:pt-0 last:pb-0">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                  <h3 className="font-medium tracking-tight">{e.title}</h3>
                  <Meta>{e.dates}</Meta>
                </div>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">
                  {e.detail}
                </p>
              </article>
            ))}
          </Section>

          <Section id="mentoring" index="04" title="Mentoring">
            {mentoring.map((m) => (
              <article key={m.title} className="py-6 first:pt-0 last:pb-0">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                  <h3 className="font-medium tracking-tight">{m.title}</h3>
                  <Meta>{m.dates}</Meta>
                </div>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">
                  {m.detail}
                </p>
              </article>
            ))}
          </Section>

          <Section id="awards" index="05" title="Awards">
            {awards.map((a) => (
              <article key={a.title} className="py-5 first:pt-0 last:pb-0">
                <h3 className="font-medium tracking-tight">{a.title}</h3>
                <p className="mt-1 text-[15px] text-muted">{a.detail}</p>
              </article>
            ))}
          </Section>
        </main>

        <footer className="flex flex-col gap-2 border-t border-rule py-10 text-sm text-muted sm:flex-row sm:justify-between">
          <a href={`mailto:${site.email}`} className={link}>
            {site.email}
          </a>
          <p>© 2026 {site.name}</p>
        </footer>
      </div>
    </>
  );
}