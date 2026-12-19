import type { ReactNode } from "react";
import {
  site,
  experience,
  projects,
  education,
  mentoring,
  awards,
} from "@/data/site";

const linkClass =
  "underline decoration-[#444] underline-offset-4 transition-colors duration-100 hover:decoration-foreground hover:text-foreground";

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section aria-labelledby={id} className="mt-16">
      <h2
        id={id}
        className="font-mono text-xs uppercase tracking-widest text-muted"
      >
        {title}
      </h2>
      <div className="mt-4 border-t border-rule">{children}</div>
    </section>
  );
}

function Row({
  title,
  meta,
  children,
}: {
  title: ReactNode;
  meta?: string;
  children?: ReactNode;
}) {
  return (
    <article className="border-b border-rule py-6">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
        <h3 className="font-medium leading-snug">{title}</h3>
        {meta ? (
          <p className="shrink-0 font-mono text-xs text-muted sm:text-right">
            {meta}
          </p>
        ) : null}
      </div>
      {children}
    </article>
  );
}

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:bg-foreground focus:px-3 focus:py-2 focus:text-background"
      >
        Skip to content
      </a>

      <div className="mx-auto max-w-2xl px-6 py-16 sm:py-24">
        <header>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            {site.name}
          </h1>
          <p className="mt-6 leading-relaxed text-muted">{site.intro}</p>
          <nav aria-label="Contact and profiles" className="mt-6">
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {site.links.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className={linkClass}
                    {...(l.href.startsWith("http")
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </header>

        <main id="main">
          <Section id="experience" title="Experience">
            {experience.map((e) => (
              <Row
                key={e.role + e.org}
                title={
                  <>
                    {e.role}
                    <span className="font-normal text-muted">
                      {" "}
                      · {e.org}, {e.place}
                    </span>
                  </>
                }
                meta={e.dates}
              >
                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted marker:text-[#555]">
                  {e.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </Row>
            ))}
          </Section>

          <Section id="projects" title="Projects">
            {projects.map((p) => (
              <Row
                key={p.title}
                title={
                  p.links[0] ? (
                    <a
                      href={p.links[0].href}
                      className={linkClass}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {p.title}
                    </a>
                  ) : (
                    p.title
                  )
                }
                meta={p.note}
              >
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {p.summary}
                </p>
                <p className="mt-3 font-mono text-xs text-muted">{p.stack}</p>
                {p.links.length > 0 ? (
                  <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                    {p.links.map((l) => (
                      <li key={l.label}>
                        <a
                          href={l.href}
                          className={linkClass}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {l.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </Row>
            ))}
          </Section>

          <Section id="education" title="Education">
            {education.map((e) => (
              <Row key={e.title} title={e.title} meta={e.dates}>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {e.detail}
                </p>
              </Row>
            ))}
          </Section>

          <Section id="mentoring" title="Mentoring & Leadership">
            {mentoring.map((m) => (
              <Row key={m.title} title={m.title} meta={m.dates}>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {m.detail}
                </p>
              </Row>
            ))}
          </Section>

          <Section id="awards" title="Awards">
            {awards.map((a) => (
              <Row key={a.title} title={a.title}>
                <p className="mt-2 text-sm text-muted">{a.detail}</p>
              </Row>
            ))}
          </Section>
        </main>

        <footer className="mt-16 flex flex-col gap-2 border-t border-rule pt-6 text-sm text-muted sm:flex-row sm:justify-between">
          <a href={`mailto:${site.email}`} className={linkClass}>
            {site.email}
          </a>
          <p>© 2026 {site.name}</p>
        </footer>
      </div>
    </>
  );
}