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
  const image = `/static/projects/${project.slug}-cover.webp`;

  return (
    <div className="mx-auto max-w-4xl px-4 pb-20 pt-8 sm:px-6">
      <div className="mb-8 flex flex-col justify-between gap-3 border-b-2 border-[var(--border-soft)] pb-4 sm:flex-row sm:items-center">
        <a
          className="arch-btn inline-flex items-center gap-2 self-start bg-[var(--bg-card)] px-4 py-2 font-mono text-xs font-bold uppercase"
          href="/#projects"
          onClick={(event) => onNavigate('/#projects', event)}
        >
          <span aria-hidden="true">&larr;</span> Back to Portfolio
        </a>
        <nav className="flex flex-wrap items-center gap-2 font-mono text-xs font-bold" aria-label="Project case studies">
          {projects.map(({ name, slug }) => (
            <a
              key={slug}
              className={[
                'rounded border-2 border-[var(--border-color)] px-3 py-1.5',
                slug === project.slug ? 'accent-btn' : 'bg-[var(--bg-card)] hover:bg-[var(--bg-subtle)]',
              ].join(' ')}
              href={`/projects/${slug}/`}
              aria-current={slug === project.slug ? 'page' : undefined}
              onClick={(event) => onNavigate(`/projects/${slug}/`, event)}
            >
              {name}
            </a>
          ))}
        </nav>
      </div>
      <article className="space-y-8">
        <header className="arch-card overflow-hidden">
          <img
            className="aspect-[9/4] w-full border-b-2 border-[var(--border-color)] bg-[var(--bg-subtle)] object-cover object-[center_48%] dark:brightness-[0.94]"
            src={image}
            alt={project.coverAlt}
            width={1586}
            height={992}
            fetchPriority="high"
          />
          <div className="p-6 sm:p-8">
            <p className="mb-1 font-mono text-xs font-bold uppercase text-[var(--accent-text)]">Engineering Case Study</p>
            <h1 className="font-display text-3xl font-bold sm:text-4xl">
              {project.name} — {project.category}
            </h1>
            <p className="mt-3 text-base text-[var(--ink-muted)]">{project.summary}</p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a className="arch-btn ink-btn px-5 py-2.5 font-mono text-xs font-bold" href={project.live} target="_blank" rel="noopener noreferrer">
                {project.liveLabel} <span aria-hidden="true">&nearr;</span>
              </a>
              <a className="arch-btn bg-[var(--bg-card)] px-5 py-2.5 font-mono text-xs font-bold" href={project.github} target="_blank" rel="noopener noreferrer">
                View Source on GitHub <span aria-hidden="true">&nearr;</span>
              </a>
            </div>
          </div>
        </header>
        <section className="arch-card p-6 sm:p-8">
          <h2 className="mb-3 font-display text-xl font-bold sm:text-2xl">1. The Problem</h2>
          <p className="text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">{project.problem}</p>
        </section>
        <section className="arch-card p-6 sm:p-8">
          <h2 className="mb-4 font-display text-xl font-bold sm:text-2xl">2. How I Built It</h2>
          <ul className="space-y-4 text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base" role="list">
            {project.sections.map(({ title, body }) => (
              <li key={title} className="flex items-start gap-3">
                <span className="mt-2 h-2 w-2 shrink-0 rounded-sm bg-[var(--accent-solid)]" aria-hidden="true" />
                <span>
                  <strong className="text-[var(--ink-primary)]">{title}.</strong> {body}
                </span>
              </li>
            ))}
          </ul>
        </section>
        <section className="arch-card p-6 sm:p-8">
          <h2 className="mb-4 font-display text-xl font-bold sm:text-2xl">3. Tech Stack &amp; Why</h2>
          <dl className="divide-y divide-[var(--border-soft)]">
            {project.stackDetails.map(([tool, reason]) => (
              <div key={tool} className="grid grid-cols-1 gap-2 py-3.5 sm:grid-cols-12">
                <dt className="font-mono text-xs font-bold sm:col-span-4 sm:text-sm">{tool}</dt>
                <dd className="text-sm text-[var(--ink-muted)] sm:col-span-8">{reason}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section className="arch-card bg-[var(--bg-callout)] p-6 sm:p-8">
          <h2 className="mb-2 font-display text-xl font-bold sm:text-2xl">4. Testing &amp; Reliability</h2>
          <p className="text-sm leading-relaxed sm:text-base">{project.testing}</p>
        </section>
      </article>
    </div>
  );
}
