import type { MouseEvent } from 'react';
import { projects } from '../lib/content';

export type ProjectItem = (typeof projects)[number];

export function ProjectPage({
  project,
  onNavigate,
}: {
  project: ProjectItem;
  onNavigate: (href: string, event?: MouseEvent<HTMLAnchorElement>) => void;
}) {
  return (
    <div className="mx-auto max-w-5xl px-4 pb-16 pt-6 sm:px-6 sm:pt-9">
      <div className="mb-7 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-soft)] pb-4">
        <a
          className="arch-btn inline-flex items-center gap-2 bg-[var(--bg-card)] px-3.5 py-2 text-sm font-semibold"
          href="/#projects"
          onClick={(event) => onNavigate('/#projects', event)}
        >
          <span aria-hidden="true">&larr;</span> All projects
        </a>
        <nav className="flex flex-wrap items-center gap-1.5 text-sm font-medium" aria-label="Project case studies">
          {projects.map(({ name, slug }) => (
            <a
              key={slug}
              className={`px-2.5 py-2 ${slug === project.slug ? 'bg-[var(--bg-callout)] text-[var(--accent-text)]' : 'hover:bg-[var(--bg-subtle)]'}`}
              href={`/projects/${slug}/`}
              aria-current={slug === project.slug ? 'page' : undefined}
              onClick={(event) => onNavigate(`/projects/${slug}/`, event)}
            >
              {name}
            </a>
          ))}
        </nav>
      </div>
      <article>
        <header className="pb-7">
          <p className="mb-2.5 text-sm font-semibold text-[var(--accent-text)]">{project.role}</p>
          <h1 className="font-display text-4xl font-bold tracking-[-0.055em] sm:text-6xl">{project.name}</h1>
          <p className="mt-2 font-display text-xl font-semibold">{project.category}</p>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-[var(--ink-muted)] sm:text-lg">{project.summary}</p>
          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            <a className="arch-btn ink-btn px-4 py-2.5 text-sm font-semibold" href={project.live} target="_blank" rel="noopener noreferrer">
              {project.liveLabel} <span aria-hidden="true">↗</span>
            </a>
            <a className="arch-btn bg-[var(--bg-card)] px-4 py-2.5 text-sm font-semibold" href={project.github} target="_blank" rel="noopener noreferrer">
              View source on GitHub <span aria-hidden="true">↗</span>
            </a>
          </div>
        </header>

        <div className="arch-card grid gap-7 p-5 sm:p-7 md:grid-cols-[minmax(0,1fr)_15rem]">
          <div className="space-y-7">
            <section aria-labelledby="project-overview">
              <h2 id="project-overview" className="mb-2 font-display text-2xl font-bold tracking-tight">Project Overview</h2>
              <p className="max-w-prose text-base leading-relaxed">{project.problem}</p>
            </section>
            <section className="border-t border-[var(--border-soft)] pt-6" aria-labelledby="project-implementation">
              <h2 id="project-implementation" className="mb-4 font-display text-2xl font-bold tracking-tight">Architecture &amp; Implementation</h2>
              <div className="space-y-4">
                {project.sections.map(({ title, body }) => (
                  <div key={title}>
                    <h3 className="font-semibold">{title}</h3>
                    <p className="mt-1 max-w-prose text-base leading-relaxed text-[var(--ink-muted)]">{body}</p>
                  </div>
                ))}
              </div>
            </section>
            <section className="border-t border-[var(--border-soft)] pt-6" aria-labelledby="project-testing">
              <h2 id="project-testing" className="mb-2 font-display text-2xl font-bold tracking-tight">Testing &amp; Reliability</h2>
              <p className="max-w-prose text-base leading-relaxed">{project.testing}</p>
            </section>
          </div>
          <section className="self-start border border-[var(--border-color)] bg-[var(--bg-subtle)] p-4" aria-labelledby="project-technologies">
            <h2 id="project-technologies" className="mb-3 font-display text-lg font-semibold">Technical Stack</h2>
            <ul className="flex flex-wrap gap-1.5" role="list">
              {project.technologies.map((tool) => (
                <li key={tool} className="border border-[var(--border-soft)] bg-[var(--bg-card)] px-2 py-1 text-sm">{tool}</li>
              ))}
            </ul>
          </section>
        </div>

        <figure className="mt-7">
          <img
            className="arch-card aspect-[9/4] w-full object-cover"
            src={`/static/projects/${project.slug}-cover.webp`}
            alt={project.coverAlt}
            width={1260}
            height={560}
            loading="lazy"
            decoding="async"
          />
          <figcaption className="mt-2 text-sm text-[var(--ink-muted)]">Landing page concept</figcaption>
        </figure>
      </article>
    </div>
  );
}
