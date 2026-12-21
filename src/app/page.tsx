import Image from "next/image";
import type { ReactNode } from "react";
import ExperienceTabs from "@/components/ExperienceTabs";
import MobileMenu from "@/components/MobileMenu";
import {
  ExternalIcon,
  FolderIcon,
  GitHubIcon,
  HexLogo,
  LinkedInIcon,
  MailIcon,
} from "@/components/Icons";
import {
  site,
  nav,
  about,
  skills,
  experience,
  projects,
  education,
  mentoring,
  awards,
  type Project,
} from "@/data/site";

const iconLink = "text-muted transition-colors duration-150 hover:text-ember";

const outlineButton =
  "inline-block border border-ember px-7 py-4 font-mono text-sm text-ember transition-colors duration-150 hover:bg-ember/10";

const inlineLink =
  "underline decoration-faint underline-offset-4 transition-colors duration-150 hover:text-ember hover:decoration-ember";

function Section({
  id,
  n,
  title,
  children,
}: {
  id: string;
  n: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="py-20 md:py-28">
      <h2
        id={`${id}-title`}
        className="mb-10 flex items-center whitespace-nowrap text-2xl font-semibold tracking-tight sm:text-3xl"
      >
        <span className="mr-3 font-mono text-xl font-normal text-ember">
          {n}.
        </span>
        {title}
        <span aria-hidden="true" className="ml-5 h-px max-w-[18rem] flex-1 bg-rule" />
      </h2>
      {children}
    </section>
  );
}

function ProjectLinks({
  project,
  align,
}: {
  project: Project;
  align: "left" | "right";
}) {
  if (project.links.length === 0) return null;
  return (
    <ul
      className={`mt-5 flex gap-5 ${align === "right" ? "md:justify-end" : ""}`}
    >
      {project.links.map((l) => (
        <li key={l.label}>
          <a
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title}: ${l.label}`}
            className={iconLink}
          >
            {l.label === "Code" ? <GitHubIcon /> : <ExternalIcon />}
          </a>
        </li>
      ))}
    </ul>
  );
}

function FeaturedProject({ project, i }: { project: Project; i: number }) {
  const reversed = i % 2 === 1;
  const href = project.links[0]?.href;
  const stack = project.stack.split(" · ");
  const hasImage = Boolean(project.image);

  const imageClass = reversed
    ? "md:col-span-7 md:col-start-6 md:row-start-1"
    : "md:col-span-7 md:col-start-1 md:row-start-1";

  const textClass = hasImage
    ? reversed
      ? "md:col-span-6 md:col-start-1 md:row-start-1 md:text-left"
      : "md:col-span-6 md:col-start-7 md:row-start-1 md:text-right"
    : reversed
      ? "md:col-span-9 md:col-start-1 md:text-left"
      : "md:col-span-9 md:col-start-4 md:text-right";

  return (
    <article className="relative grid items-center gap-6 md:grid-cols-12 md:gap-0">
      {hasImage && project.image ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.title} screenshot`}
          className={`group relative block aspect-video bg-ember ${imageClass}`}
        >
          <Image
            src={project.image}
            alt={`Screenshot of ${project.title}`}
            fill
            sizes="(min-width: 768px) 60vw, 100vw"
            className="object-cover mix-blend-multiply grayscale transition duration-200 group-hover:mix-blend-normal group-hover:grayscale-0"
          />
        </a>
      ) : null}

      <div className={`relative z-10 ${textClass}`}>
        <p className="font-mono text-xs text-ember">Featured project</p>
        <h3 className="mt-2 text-2xl font-semibold leading-snug tracking-tight sm:text-3xl">
          {href ? (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors duration-150 hover:text-ember"
            >
              {project.title}
            </a>
          ) : (
            project.title
          )}
        </h3>
        {project.note ? (
          <p className="mt-2 font-mono text-xs text-muted">{project.note}</p>
        ) : null}
        <p className="mt-5 bg-surface p-6 text-left text-base leading-7 text-slate shadow-lg shadow-black/30 md:text-inherit md:[text-align:inherit]">
          {project.summary}
        </p>
        <ul
          className={`mt-5 flex flex-wrap gap-x-5 gap-y-1 font-mono text-xs text-muted ${
            reversed ? "" : "md:justify-end"
          }`}
        >
          {stack.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        <ProjectLinks project={project} align={reversed ? "left" : "right"} />
      </div>
    </article>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const href = project.links[0]?.href;
  const stack = project.stack.split(" · ");
  return (
    <li className="flex flex-col bg-surface p-7 shadow-lg shadow-black/30">
      <div className="flex items-center justify-between text-ember">
        <FolderIcon />
        <ul className="flex gap-4 text-muted">
          {project.links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title}: ${l.label}`}
                className="transition-colors duration-150 hover:text-ember"
              >
                {l.label === "Code" ? <GitHubIcon /> : <ExternalIcon />}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <h3 className="mt-8 text-xl font-semibold leading-snug">
        {href ? (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors duration-150 hover:text-ember"
          >
            {project.title}
          </a>
        ) : (
          project.title
        )}
      </h3>
      <p className="mt-3 text-sm leading-6 text-slate">{project.summary}</p>
      <ul className="mt-auto flex flex-wrap gap-x-4 gap-y-1 pt-6 font-mono text-xs text-muted">
        {stack.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
    </li>
  );
}

function SubHead({ children }: { children: ReactNode }) {
  return (
    <h3 className="mb-5 mt-14 font-mono text-xs uppercase tracking-[0.18em] text-ember first:mt-0">
      {children}
    </h3>
  );
}

function Entry({
  title,
  dates,
  detail,
}: {
  title: string;
  dates?: string;
  detail: string;
}) {
  return (
    <article className="border-b border-rule py-6 first:pt-0 last:border-b-0">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
        <h4 className="text-lg font-semibold leading-snug">{title}</h4>
        {dates ? (
          <p className="shrink-0 font-mono text-xs text-muted">{dates}</p>
        ) : null}
      </div>
      <p className="mt-2 text-base leading-7 text-slate">{detail}</p>
    </article>
  );
}

export default function Home() {
  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-30 focus:bg-foreground focus:px-3 focus:py-2 focus:text-background"
      >
        Skip to content
      </a>

      <header className="fixed inset-x-0 top-0 z-20 h-16 border-b border-rule bg-background">
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-6 sm:px-10">
          <a
            href="#top"
            aria-label="Emad Riyaz Ahamed, back to top"
            className="text-ember transition-colors duration-150 hover:text-foreground"
          >
            <HexLogo />
          </a>

          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-8 text-sm text-foreground">
              {nav.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="font-mono text-xs transition-colors duration-150 hover:text-ember"
                  >
                    <span className="mr-2 text-ember">{item.n}.</span>
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={site.cv}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-ember px-4 py-2.5 font-mono text-xs text-ember transition-colors duration-150 hover:bg-ember/10"
                >
                  Resume
                </a>
              </li>
            </ul>
          </nav>

          <MobileMenu items={nav} cv={site.cv} />
        </div>
      </header>

      {/* Side rails: wide screens only */}
      <div className="fixed bottom-0 left-9 hidden flex-col items-center gap-5 min-[1180px]:flex">
        <a
          href={site.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          className={iconLink}
        >
          <GitHubIcon />
        </a>
        <a
          href={site.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className={iconLink}
        >
          <LinkedInIcon />
        </a>
        <a href={`mailto:${site.email}`} aria-label="Email" className={iconLink}>
          <MailIcon />
        </a>
        <span aria-hidden="true" className="mt-1 h-24 w-px bg-faint" />
      </div>
      <div className="fixed bottom-0 right-9 hidden flex-col items-center gap-6 min-[1180px]:flex">
        <a
          href={`mailto:${site.email}`}
          className="font-mono text-xs tracking-wider text-muted transition-colors duration-150 [writing-mode:vertical-rl] hover:text-ember"
        >
          {site.email}
        </a>
        <span aria-hidden="true" className="h-24 w-px bg-faint" />
      </div>

      <div id="top" className="mx-auto max-w-[62.5rem] px-6 md:px-12 lg:px-16">
        <main id="main">
          <section
            aria-label="Introduction"
            className="flex min-h-screen flex-col justify-center pb-16 pt-28"
          >
            <p className="font-mono text-base text-ember">Hi, my name is</p>
            <h1 className="mt-5 text-5xl font-bold leading-[1.05] tracking-tight sm:text-7xl md:text-[5.25rem]">
              Emad Riyaz Ahamed.
              <span className="mt-1 block text-slate">{site.tagline}</span>
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-8 text-slate">
              {site.intro}
            </p>
            <div className="mt-12">
              <a href="#projects" className={outlineButton}>
                See my projects
              </a>
            </div>
          </section>

          <Section id="about" n="01" title="About">
            <div
              className={
                site.photo
                  ? "grid gap-12 md:grid-cols-[3fr_2fr]"
                  : "max-w-2xl"
              }
            >
              <div>
                <div className="space-y-5 text-base leading-7 text-slate">
                  {about.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
                <div className="mt-10 space-y-8">
                  {skills.map((s) => (
                    <div key={s.label}>
                      <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-ember">
                        {s.label}
                      </h3>
                      <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 font-mono text-xs text-muted sm:grid-cols-3">
                        {s.items.map((item) => (
                          <li
                            key={item}
                            className="relative pl-5 before:absolute before:left-0 before:text-ember before:content-['▹']"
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
                <div className="relative mx-auto w-full max-w-xs self-start md:mx-0">
                  <div
                    aria-hidden="true"
                    className="absolute left-5 top-5 h-full w-full border border-ember"
                  />
                  <div className="relative aspect-square bg-ember">
                    <Image
                      src={site.photo}
                      alt="Emad Riyaz Ahamed"
                      fill
                      sizes="(min-width: 768px) 320px, 80vw"
                      className="object-cover mix-blend-multiply grayscale transition duration-200 hover:mix-blend-normal hover:grayscale-0"
                    />
                  </div>
                </div>
              ) : null}
            </div>
          </Section>

          <Section id="experience" n="02" title="Experience">
            <ExperienceTabs jobs={experience} />
          </Section>

          <Section id="projects" n="03" title="Projects">
            <div className="space-y-24 md:space-y-28">
              {featured.map((p, i) => (
                <FeaturedProject key={p.title} project={p} i={i} />
              ))}
            </div>

            {others.length > 0 ? (
              <div className="mt-28">
                <h3 className="text-center text-2xl font-semibold tracking-tight">
                  Other Projects
                </h3>
                <ul className="mt-10 grid gap-5 sm:grid-cols-2">
                  {others.map((p) => (
                    <ProjectCard key={p.title} project={p} />
                  ))}
                </ul>
              </div>
            ) : null}
          </Section>

          <Section id="education" n="04" title="Education & Mentoring">
            <SubHead>Education</SubHead>
            {education.map((e) => (
              <Entry key={e.title} {...e} />
            ))}
            <SubHead>Mentoring & leadership</SubHead>
            {mentoring.map((m) => (
              <Entry key={m.title} {...m} />
            ))}
            <SubHead>Awards</SubHead>
            {awards.map((a) => (
              <Entry key={a.title} title={a.title} detail={a.detail} />
            ))}
          </Section>

          <section
            id="contact"
            aria-labelledby="contact-title"
            className="mx-auto max-w-xl py-24 text-center md:py-32"
          >
            <p className="font-mono text-base text-ember">05. What&rsquo;s next?</p>
            <h2
              id="contact-title"
              className="mt-4 text-4xl font-bold tracking-tight sm:text-6xl"
            >
              Get in touch
            </h2>
            <p className="mt-6 text-lg leading-8 text-slate">
              Email is the quickest way to reach me. I&rsquo;m glad to talk about
              the projects above, my placement year, or applying for placements
              at Sheffield.
            </p>
            <div className="mt-12">
              <a href={`mailto:${site.email}`} className={outlineButton}>
                Say hello
              </a>
            </div>
          </section>
        </main>

        <footer className="py-8 text-center font-mono text-xs text-muted">
          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            className={inlineLink}
          >
            Designed &amp; built by {site.name}
          </a>
        </footer>
      </div>
    </>
  );
}