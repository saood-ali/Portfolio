import { useCallback, useEffect, useRef, useState, type FormEvent, type MouseEvent, type PointerEvent } from 'react';
import { ChartTooltip, type TooltipState } from '../components/ChartTooltip';
import { CodeforcesSection } from '../components/CodeforcesSection';
import { GithubSection } from '../components/GithubSection';
import { LeetCodeSection } from '../components/LeetCodeSection';
import { Icon } from '../components/Icon';
import { SectionTitle } from '../components/SectionTitle';
import { education, profiles, projects, resume, skills } from '../lib/content';

const contactProfiles = [
  ['GitHub', profiles.github],
  ['LinkedIn', profiles.linkedin],
] as const;

const codingProfiles = [
  ['Codeforces', profiles.codeforces],
  ['CodeChef', profiles.codechef],
  ['LeetCode', profiles.leetcode],
  ['Codolio', profiles.codolio],
] as const;

export function HomePage({ onNavigate }: { onNavigate: (href: string, event?: MouseEvent<HTMLAnchorElement>) => void }) {
  const [tooltip, setTooltip] = useState<TooltipState>(null);
  const [toast, setToast] = useState('');
  const toastTimerRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== undefined) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const showTooltip = useCallback((text: string, event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== 'mouse') return;
    const node = document.getElementById('chart-tooltip');
    const tooltipWidth = node?.offsetWidth || 220;
    const tooltipHeight = node?.offsetHeight || 28;
    const left = Math.min(event.clientX + 12, window.innerWidth - tooltipWidth - 10);
    setTooltip({
      text,
      x: Math.max(4, left),
      y: Math.max(4, event.clientY - tooltipHeight - 10),
    });
  }, []);

  const hideTooltip = useCallback(() => {
    setTooltip(null);
  }, []);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(profiles.email);
      setToast('Email address copied.');
    } catch {
      setToast('Select the email address to copy it.');
    }
    window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(''), 3500);
  }

  function handleContactSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get('name') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const message = String(data.get('message') ?? '')
      .trim()
      .replace(/\r?\n/g, '\r\n');
    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(`${message}\r\n\r\n${name}\r\n${email}`);
    window.location.href = `mailto:${profiles.email}?subject=${subject}&body=${body}`;
  }

  return (
    <>
      <div className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <section id="top" tabIndex={-1} className="hero" aria-labelledby="hero-title">
          <div className="hero-heading">
            <p className="hero-name">Saood Ali <span aria-hidden="true">/</span> IIIT Lucknow</p>
            <h1 id="hero-title" className="hero-title">
              Software <span>Developer</span>
            </h1>
          </div>
          <div className="hero-details">
            <p className="hero-status"><span aria-hidden="true" /> Open to software engineering roles</p>
            <p className="hero-intro">
              I build full-stack apps and spend most of my time on the backend. I like figuring out how to keep a room in sync, retry a failed write, or keep an API simple.
            </p>
            <div className="hero-actions">
              <a className="arch-btn accent-btn" href={resume.view} target="_blank" rel="noopener noreferrer">
                <Icon name="eye" size={17} /> View Resume
              </a>
              <a className="arch-btn bg-[var(--bg-card)]" href={resume.download} download="Saood_Ali_Resume.pdf">
                <Icon name="download" size={17} /> Download Resume
              </a>
            </div>
          </div>
        </section>

        <section id="projects" tabIndex={-1} className="portfolio-section" aria-labelledby="projects-title">
          <header className="mb-7 flex flex-wrap items-end justify-between gap-3">
            <SectionTitle id="projects-title" title="Selected Projects" />
            <a
              className="text-link text-sm"
              href={`${profiles.github}?tab=repositories`}
              target="_blank"
              rel="noopener noreferrer"
            >
              All repositories on GitHub <span aria-hidden="true">↗</span>
            </a>
          </header>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <article key={project.slug} className="project-card arch-card flex min-w-0 flex-col justify-between">
                <div>
                  <img
                    className="aspect-[9/4] w-full border-b border-[var(--border-color)] bg-[var(--bg-subtle)] object-cover"
                    src={`/static/projects/${project.slug}-cover.webp`}
                    alt={project.coverAlt}
                    width={1260}
                    height={560}
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="p-5 sm:p-6">
                    <h3 className="font-display text-2xl font-bold tracking-tight">{project.name}</h3>
                    <p className="mt-1 text-sm font-medium text-[var(--ink-muted)]">{project.category}</p>
                    <p className="mt-3 text-[15px] leading-relaxed">{project.summary}</p>
                    <ul className="mt-4 flex flex-wrap gap-1.5" role="list">
                      {project.stack.map((tool) => (
                        <li key={tool} className="border border-[var(--border-soft)] px-2 py-0.5 font-mono text-xs text-[var(--ink-muted)]">
                          {tool}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="grid gap-3 border-t border-[var(--border-soft)] px-5 py-4 sm:px-6">
                  <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 text-sm">
                    <a className="text-link" href={project.live} target="_blank" rel="noopener noreferrer">
                      {project.liveLabel} <span aria-hidden="true">↗</span>
                      <span className="sr-only"> for {project.name}</span>
                    </a>
                    <a className="text-link" href={project.github} target="_blank" rel="noopener noreferrer">
                      GitHub <span aria-hidden="true">↗</span>
                      <span className="sr-only"> repository for {project.name}</span>
                    </a>
                  </div>
                  <a
                    className="arch-btn accent-btn inline-flex items-center justify-between gap-2 px-3 py-2 text-sm font-semibold"
                    href={`/projects/${project.slug}/`}
                    onClick={(event) => onNavigate(`/projects/${project.slug}/`, event)}
                  >
                    Case study <span aria-hidden="true">→</span>
                    <span className="sr-only"> for {project.name}</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="about" tabIndex={-1} className="portfolio-section" aria-labelledby="about-title">
          <header className="mb-7">
            <SectionTitle id="about-title" title="About & Education" />
          </header>
          <div className="grid grid-cols-1 gap-5">
            <div className="arch-card flex flex-col justify-between gap-5 p-6 sm:p-7">
              <div className="space-y-4">
                <p className="max-w-3xl text-[17px] leading-relaxed">
                  I’m Saood, an Information Technology undergraduate at IIIT Lucknow. I build full-stack projects to learn how systems fit together. The part I usually come back to is <strong>backend engineering and distributed systems</strong>.
                </p>
                <p className="max-w-3xl text-[17px] leading-relaxed">
                  I practice <strong>data structures and algorithms</strong> through competitive programming in C++. In my projects, I’ve been learning what happens after the happy path ends, like when a room loses its connection or a cache goes down.
                </p>
              </div>
              <figure className="w-fit max-w-full border border-[var(--border-soft)] bg-[var(--bg-subtle)] px-4 py-3">
                <blockquote className="text-sm font-medium italic">“Change is the only constant.”</blockquote>
                <figcaption className="mt-1.5 text-right text-sm font-medium text-[var(--accent-text)]">— Heraclitus</figcaption>
              </figure>
            </div>
            <section id="education" className="arch-card p-6 sm:p-7" aria-labelledby="education-title">
              <header className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-soft)] pb-3">
                <h3 id="education-title" className="font-display text-lg font-semibold">
                  Education
                </h3>
                <p className="text-sm font-medium text-[var(--ink-muted)]">
                  <time dateTime="2024-08">2024</time> – <time dateTime="2028-08">2028</time> (expected)
                </p>
              </header>
              <div className="mb-5">
                <p className="font-display text-lg font-bold">{education.institution}</p>
                <p className="text-sm text-[var(--ink-muted)]">{education.degree}</p>
                <div className="mt-2 inline-flex flex-wrap items-center gap-x-2 gap-y-0.5 rounded border border-[var(--border-color)] bg-[var(--bg-subtle)] px-2.5 py-1 text-sm font-semibold">
                  <span>CGPA {education.cgpa}</span>
                  <span className="text-[var(--accent-text)]" aria-hidden="true">
                    |
                  </span>
                  <span>
                    Sem 4: <span className="text-[var(--accent-text)]">{education.semesterGpa}</span>
                  </span>
                </div>
              </div>
              <ul className="space-y-3 text-sm" role="list">
                <li className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-sm bg-[var(--accent-solid)]" aria-hidden="true" />
                  <span>
                    Placed <strong>255th</strong> with Team ACed in the <strong>2026 ICPC India Preliminary Round</strong>.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-sm bg-[var(--positive-solid)]" aria-hidden="true" />
                  <span>
                    <strong>Core coursework</strong> includes {education.coursework.join(', ')}.
                  </span>
                </li>
              </ul>
            </section>
          </div>
        </section>

        <section id="skills" tabIndex={-1} className="portfolio-section" aria-labelledby="skills-title">
          <header className="mb-7 flex flex-wrap items-center justify-between gap-3">
            <SectionTitle id="skills-title" title="Technical Skills" />
          </header>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {skills.map(({ title, items }) => (
              <article key={title} className="arch-card p-5">
                <h3 className="mb-3.5 border-b border-[var(--border-soft)] pb-2.5 text-sm font-semibold">
                  {title}
                </h3>
                <ul className="flex flex-wrap gap-2" role="list">
                  {items.map(([name, slug]) => (
                    <li
                      key={name}
                      className="inline-flex items-center gap-2 border border-[var(--border-soft)] px-3 py-1.5 text-sm font-medium"
                    >
                      {slug.startsWith(':') ? (
                        <Icon name={slug.slice(1)} size={16} />
                      ) : (
                        <img
                          className={['h-4 w-4 object-contain', ['express', 'next', 'kafka'].includes(slug) && 'dark:invert']
                            .filter(Boolean)
                            .join(' ')}
                          src={`/static/icons/${slug}.svg`}
                          alt=""
                          width={16}
                          height={16}
                          loading="lazy"
                        />
                      )}
                      {name}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="problem-solving" tabIndex={-1} className="portfolio-section" aria-labelledby="activity-title">
          <header className="mb-7">
            <SectionTitle id="activity-title" title="Problem Solving" />
          </header>
          <nav className="mb-8" aria-label="Coding profiles">
            <ul className="grid grid-cols-2 gap-3 text-sm font-semibold sm:flex sm:flex-wrap" role="list">
              {codingProfiles.map(([name, url]) => (
                <li key={name}>
                  <a className="arch-btn flex items-center justify-center gap-2 bg-[var(--bg-card)] px-3 py-2.5" href={url} target="_blank" rel="noopener noreferrer">
                    {name} <span aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <CodeforcesSection onShowTooltip={showTooltip} onHideTooltip={hideTooltip} />
          <LeetCodeSection onShowTooltip={showTooltip} onHideTooltip={hideTooltip} />
        </section>

        <section id="github" className="portfolio-section" aria-labelledby="github-section-title">
          <header className="mb-7">
            <SectionTitle id="github-section-title" title="GitHub Activity" />
          </header>
          <GithubSection handle="saood-ali" url={profiles.github} onShowTooltip={showTooltip} onHideTooltip={hideTooltip} />
        </section>

        <section id="contact" tabIndex={-1} className="portfolio-section" aria-labelledby="contact-title">
          <header className="mb-6">
            <SectionTitle id="contact-title" title="Contact" />
          </header>
          <p className="mb-6 flex items-center gap-3 text-base">
            <span className="h-2 w-2 shrink-0 rounded-full bg-[var(--positive-solid)]" aria-hidden="true" />
            <span>
              Open to <strong>freelance projects</strong>, <strong>SDE internships</strong>, and <strong>full-time roles</strong>.
            </span>
          </p>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <div className="arch-card space-y-4 p-5">
                <div>
                  <h3 className="text-sm font-semibold text-[var(--ink-muted)]">Location</h3>
                  <p className="mt-0.5 text-sm font-medium sm:text-base">India</p>
                </div>
                <div className="border-t border-[var(--border-soft)] pt-3">
                  <h3 className="text-sm font-semibold text-[var(--ink-muted)]">Direct Email</h3>
                  <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2 rounded border border-[var(--border-soft)] bg-[var(--bg-subtle)] p-2.5">
                    <a className="min-w-0 contact-email break-all text-sm font-semibold" href={`mailto:${profiles.email}`}>
                      {profiles.email}
                    </a>
                    <button
                      type="button"
                      className="arch-btn shrink-0 bg-[var(--bg-card)] px-2.5 py-1 font-mono text-[11px] font-bold uppercase"
                      data-copy-email={profiles.email}
                      aria-label="Copy email address"
                      onClick={() => void handleCopyEmail()}
                    >
                      Copy
                    </button>
                  </div>
                </div>
              </div>
              <div className="arch-card p-5">
                <h3 className="mb-3 text-sm font-semibold text-[var(--ink-muted)]">Find me online</h3>
                <ul className="grid grid-cols-2 gap-2.5 font-mono text-xs font-bold" role="list">
                  {contactProfiles.map(([name, url]) => (
                    <li key={name} className="min-w-0">
                      <a className="arch-btn block bg-[var(--bg-card)] p-2.5 text-center hover:bg-[var(--bg-subtle)]" href={url} target="_blank" rel="noopener noreferrer">
                        {name} <span aria-hidden="true">↗</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <form className="contact-form arch-card space-y-4 p-6 lg:col-span-7" action={`mailto:${profiles.email}`} method="get" onSubmit={handleContactSubmit}>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="contact-label">
                  Name
                  <input className="contact-input" name="name" autoComplete="name" maxLength={100} placeholder="Your name" required />
                </label>
                <label className="contact-label">
                  Email
                  <input className="contact-input" name="email" type="email" autoComplete="email" maxLength={254} placeholder="you@example.com" required />
                </label>
              </div>
              <label className="contact-label">
                Message
                <textarea className="contact-input" name="message" rows={4} maxLength={1800} placeholder="How can I help?" required />
              </label>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <button className="arch-btn accent-btn px-4 py-2.5 text-sm font-semibold" type="submit">
                  Open email draft <span aria-hidden="true">&rarr;</span>
                </button>
                <p className="font-mono text-xs text-[var(--ink-muted)]">Opens in your email app.</p>
              </div>
            </form>
          </div>
        </section>
      </div>
      <ChartTooltip tooltip={tooltip} />
      <p id="copy-toast" className="copy-toast fixed bottom-5 right-5 z-50 max-w-[calc(100%-2.5rem)] rounded-md border-2 border-[var(--border-color)] px-4 py-3 font-mono text-xs font-semibold" role="status">
        {toast}
      </p>
    </>
  );
}
