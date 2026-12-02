import { useCallback, useEffect, useRef, useState, type FormEvent, type MouseEvent, type PointerEvent } from 'react';
import { ChartTooltip, type TooltipState } from '../components/ChartTooltip';
import { CodeforcesSection } from '../components/CodeforcesSection';
import { GithubSection } from '../components/GithubSection';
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
        <section id="top" className="flex flex-col items-center pb-16 pt-14 text-center sm:pb-24 sm:pt-20" aria-labelledby="hero-title">
          <p className="arch-btn mb-7 inline-flex items-center gap-2 bg-[var(--bg-card)] px-3.5 py-1.5 font-mono text-xs font-semibold uppercase tracking-wide">
            <span className="inline-block h-2.5 w-2.5 shrink-0 rounded-full bg-[var(--positive-solid)]" aria-hidden="true" />
            Open to software engineering roles
          </p>
          <h1 id="hero-title" className="font-display text-4xl font-bold uppercase leading-[0.95] tracking-tight sm:text-6xl md:text-7xl lg:text-[82px]">
            <span className="block">Backend &amp; Full Stack</span>
            <span className="hero-outline mt-1 block">Engineer</span>
          </h1>
          <div className="arch-card mt-8 w-full max-w-2xl bg-[var(--bg-callout)] px-5 py-4 sm:px-7 sm:py-5">
            <p className="font-mono text-sm font-medium leading-relaxed sm:text-base">
              I build reliable backends and real-time systems, and solve algorithmic problems in C++.
            </p>
            <p className="mt-2 font-mono text-xs font-bold uppercase tracking-wider text-[var(--accent-text)] sm:text-sm">
              C++ &bull; TypeScript &bull; Node.js &bull; Distributed Systems
            </p>
          </div>
          <div className="mt-9 flex w-full flex-col items-center justify-center gap-4 sm:w-auto sm:flex-row">
            <a
              className="arch-btn ink-btn inline-flex w-full items-center justify-center gap-2.5 px-8 py-3.5 font-mono text-sm font-bold uppercase tracking-wide sm:w-auto"
              href={resume.view}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon name="eye" size={16} /> View Resume
            </a>
            <a
              className="arch-btn inline-flex w-full items-center justify-center gap-2.5 bg-[var(--bg-card)] px-8 py-3.5 font-mono text-sm font-bold uppercase tracking-wide sm:w-auto"
              href={resume.download}
              download="Saood_Ali_Resume.pdf"
            >
              <Icon name="download" size={16} /> Download Resume
            </a>
          </div>
        </section>

        <section id="about" className="border-t-2 border-[var(--border-soft)] py-12" aria-labelledby="about-title">
          <header className="mb-7">
            <SectionTitle index="01" id="about-title" title="About Me & Academics" />
          </header>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="arch-card flex flex-col justify-between gap-5 p-6 sm:p-7">
              <div className="space-y-4">
                <p className="text-base leading-relaxed sm:text-[17px]">
                  Hi, I’m <strong>Saood Ali</strong>, an IT undergraduate at <strong>IIIT Lucknow</strong>. I enjoy building systems that hold up under real traffic.
                </p>
                <p className="text-base leading-relaxed sm:text-[17px]">
                  I practice <strong>data structures and algorithms</strong> through competitive programming. My full-stack projects are where I put those skills to work. I’m especially interested in <strong>backend engineering and distributed systems</strong>, from retrying events after an outage to keeping real-time rooms in sync. I like learning new tools when a problem calls for them.
                </p>
              </div>
              <figure className="rounded-md bg-[var(--bg-subtle)] px-4 py-3 font-mono">
                <blockquote className="text-sm font-medium italic">“Change is the only constant.”</blockquote>
                <figcaption className="mt-1.5 text-right text-xs font-semibold text-[var(--accent-text)]">— Heraclitus</figcaption>
              </figure>
            </div>
            <section id="education" className="arch-card p-6 sm:p-7" aria-labelledby="education-title">
              <header className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b-2 border-[var(--border-soft)] pb-3">
                <h3 id="education-title" className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)]">
                  Education &amp; Highlights
                </h3>
                <p className="font-mono text-xs font-bold text-[var(--positive-text)]">
                  <time dateTime="2024-08">2024</time> – <time dateTime="2028-08">2028</time> (expected)
                </p>
              </header>
              <div className="mb-5">
                <h4 className="font-display text-lg font-bold">
                  IIIT Lucknow<span className="sr-only"> · {education.institution}</span>
                </h4>
                <p className="text-sm text-[var(--ink-muted)]">{education.degree}</p>
                <div className="mt-2 inline-flex flex-wrap items-center gap-x-2 gap-y-0.5 rounded border border-[var(--border-color)] bg-[var(--bg-callout)] px-2.5 py-1 font-mono text-xs font-bold">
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
                    <strong>ICPC India Prelims 2026.</strong> Placed <strong>255th</strong> with Team ACed.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-sm bg-[var(--positive-solid)]" aria-hidden="true" />
                  <span>
                    <strong>Core CS.</strong> {education.coursework.join(', ')}.
                  </span>
                </li>
              </ul>
            </section>
          </div>
        </section>

        <section id="skills" className="border-t-2 border-[var(--border-soft)] py-12" aria-labelledby="skills-title">
          <header className="mb-7 flex flex-wrap items-center justify-between gap-3">
            <SectionTitle index="02" id="skills-title" title="Skills & Tech Stack" />
            <p className="font-mono text-xs text-[var(--ink-muted)]">Languages, tools &amp; frameworks</p>
          </header>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {skills.map(({ title, items }) => (
              <article key={title} className="arch-card p-5">
                <h3 className="mb-3.5 border-b-2 border-[var(--border-soft)] pb-2.5 font-mono text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)]">
                  {title}
                </h3>
                <ul className="flex flex-wrap gap-2" role="list">
                  {items.map(([name, slug]) => (
                    <li
                      key={name}
                      className="inline-flex items-center gap-2 rounded border border-[var(--border-soft)] bg-[var(--bg-subtle)] px-3 py-1.5 text-xs font-medium"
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

        <section id="projects" className="border-t-2 border-[var(--border-soft)] py-12" aria-labelledby="projects-title">
          <header className="mb-7 flex flex-wrap items-center justify-between gap-3">
            <SectionTitle index="03" id="projects-title" title="Selected Works" />
            <p className="font-mono text-xs text-[var(--ink-muted)]">Landing page concepts and engineering case studies</p>
          </header>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {projects.map((project) => (
              <article key={project.slug} className="arch-card flex min-w-0 flex-col justify-between overflow-hidden">
                <div>
                  <img
                    className="aspect-[9/4] w-full border-b-2 border-[var(--border-color)] bg-[var(--bg-subtle)] object-cover object-[center_48%] dark:brightness-[0.94]"
                    src={`/static/projects/${project.slug}-cover.webp`}
                    alt={project.coverAlt}
                    width={1586}
                    height={992}
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="p-5 sm:p-6">
                    <h3 className="font-display text-xl font-bold">{project.name}</h3>
                    <p className="mt-0.5 font-mono text-xs text-[var(--ink-muted)]">{project.category}</p>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)]">{project.summary}</p>
                    <ul className="mt-4 flex flex-wrap gap-1.5" role="list">
                      {project.stack.map((tool) => (
                        <li key={tool} className="rounded border border-[var(--border-soft)] bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-[11px] font-semibold">
                          {tool}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-t-2 border-[var(--border-soft)] bg-[var(--bg-subtle)] px-5 py-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <a className="arch-btn bg-[var(--bg-card)] px-3 py-1.5 font-mono text-xs font-bold" href={project.live} target="_blank" rel="noopener noreferrer">
                      {project.liveLabel} <span aria-hidden="true">&nearr;</span>
                      <span className="sr-only"> for {project.name}</span>
                    </a>
                    <a className="arch-btn bg-[var(--bg-card)] px-3 py-1.5 font-mono text-xs font-bold" href={project.github} target="_blank" rel="noopener noreferrer">
                      GitHub <span aria-hidden="true">&nearr;</span>
                      <span className="sr-only"> repository for {project.name}</span>
                    </a>
                  </div>
                  <a
                    className="arch-btn accent-btn px-3.5 py-1.5 font-mono text-xs font-bold"
                    href={`/projects/${project.slug}/`}
                    onClick={(event) => onNavigate(`/projects/${project.slug}/`, event)}
                  >
                    Read Case Study <span aria-hidden="true">&rarr;</span>
                    <span className="sr-only"> for {project.name}</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-9 text-center">
            <a
              className="arch-btn inline-flex items-center gap-2 bg-[var(--bg-card)] px-6 py-3 font-mono text-xs font-bold uppercase sm:text-sm"
              href={`${profiles.github}?tab=repositories`}
              target="_blank"
              rel="noopener noreferrer"
            >
              View all repositories on GitHub <span aria-hidden="true">&rarr;</span>
            </a>
          </div>
        </section>

        <section id="problem-solving" className="border-t-2 border-[var(--border-soft)] py-12" aria-labelledby="activity-title">
          <header className="mb-7">
            <SectionTitle index="04" id="activity-title" title="Problem Solving" />
          </header>
          <nav className="mb-8" aria-label="Coding profiles">
            <ul className="grid grid-cols-2 gap-3 font-mono text-xs font-bold sm:flex sm:flex-wrap" role="list">
              {codingProfiles.map(([name, url]) => (
                <li key={name}>
                  <a className="arch-btn flex items-center justify-center gap-2 bg-[var(--bg-card)] px-3 py-2.5" href={url} target="_blank" rel="noopener noreferrer">
                    {name} <span aria-hidden="true">&nearr;</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <CodeforcesSection onShowTooltip={showTooltip} onHideTooltip={hideTooltip} />

          {/*
          <section id="leetcode" className="mt-10" aria-labelledby="leetcode-section-title">
            <h3 id="leetcode-section-title" className="mb-7 font-display text-xl font-bold sm:text-2xl">LeetCode</h3>
          </section>
          */}
        </section>

        <section id="github" className="border-t-2 border-[var(--border-soft)] py-12" aria-labelledby="github-section-title">
          <header className="mb-7">
            <SectionTitle index="05" id="github-section-title" title="GitHub Activity" />
          </header>
          <GithubSection handle="saood-ali" url={profiles.github} onShowTooltip={showTooltip} onHideTooltip={hideTooltip} />
        </section>

        <section id="contact" className="border-t-2 border-[var(--border-soft)] py-12" aria-labelledby="contact-title">
          <header className="mb-6">
            <SectionTitle index="06" id="contact-title" title="Contact Me" />
          </header>
          <p className="arch-card mb-6 flex items-center gap-3 p-4 font-mono text-xs font-semibold sm:text-sm">
            <span className="h-3 w-3 shrink-0 rounded-full bg-[var(--accent-solid)]" aria-hidden="true" />
            <span>
              Open to <strong>freelance projects</strong>, <strong>SDE internships</strong>, and <strong>full-time roles</strong>.
            </span>
          </p>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <div className="arch-card space-y-4 p-5">
                <div>
                  <h3 className="font-mono text-[11px] uppercase text-[var(--ink-muted)]">Location</h3>
                  <p className="mt-0.5 text-sm font-medium sm:text-base">India &bull; Earth</p>
                </div>
                <div className="border-t border-[var(--border-soft)] pt-3">
                  <h3 className="font-mono text-[11px] uppercase text-[var(--ink-muted)]">Direct Email</h3>
                  <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2 rounded border-2 border-[var(--border-soft)] bg-[var(--bg-subtle)] p-2.5">
                    <a className="min-w-0 break-all font-mono text-xs font-bold text-[var(--link-blue)] sm:text-sm" href={`mailto:${profiles.email}`}>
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
                <h3 className="mb-3 font-mono text-[11px] uppercase text-[var(--ink-muted)]">Profiles &amp; Links</h3>
                <ul className="grid grid-cols-2 gap-2.5 font-mono text-xs font-bold" role="list">
                  {contactProfiles.map(([name, url]) => (
                    <li key={name} className="min-w-0">
                      <a className="arch-btn block bg-[var(--bg-card)] p-2.5 text-center hover:bg-[var(--bg-subtle)]" href={url} target="_blank" rel="noopener noreferrer">
                        {name} <span aria-hidden="true">&nearr;</span>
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
                <button className="arch-btn accent-btn px-6 py-3 font-mono text-xs font-bold uppercase tracking-wide sm:text-sm" type="submit">
                  Open Email Draft <span aria-hidden="true">&rarr;</span>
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
