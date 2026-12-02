import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { Icon } from './Icon';

const links = [
  ['Projects', 'projects'],
  ['About', 'about'],
  ['Skills', 'skills'],
  ['Problem Solving', 'problem-solving'],
] as const;

export function Header({ onNavigate }: { onNavigate: (href: string, event?: MouseEvent<HTMLAnchorElement>) => void }) {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  function toggleTheme() {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    setTheme(next);
    try {
      localStorage.setItem('saood-theme', next);
    } catch {}
  }

  const nextThemeLabel = theme === 'dark' ? 'light' : 'dark';

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-soft)] bg-[var(--bg-header)] px-4 py-2.5 sm:px-6">
      <div className="mx-auto flex max-w-[69rem] items-center justify-between gap-3">
        <a
          className="wordmark inline-flex items-center gap-2.5 border border-[var(--border-color)] bg-[var(--bg-card)] pr-3.5 font-mono text-sm font-bold"
          href="/#top"
          onClick={(event) => onNavigate('/#top', event)}
        >
          <span className="wordmark-mark" aria-hidden="true">SA</span> Saood Ali
        </a>
        <div className="flex items-center gap-2.5">
          <button
            className="arch-btn theme-toggle flex h-10 w-10 items-center justify-center bg-[var(--bg-card)]"
            type="button"
            aria-label={`Switch to ${nextThemeLabel} theme`}
            title={`Switch to ${nextThemeLabel} theme`}
            onClick={toggleTheme}
          >
            <span className="flex dark:hidden">
              <Icon name="moon" size={16} />
            </span>
            <span className="hidden dark:flex">
              <Icon name="sun" size={16} />
            </span>
          </button>
          <nav
            className="hidden items-stretch divide-x divide-[var(--border-color)] border border-[var(--border-color)] bg-[var(--bg-card)] font-mono text-xs font-semibold md:flex"
            aria-label="Main navigation"
          >
            {links.map(([label, id]) => (
              <a
                key={id}
                className="grid h-[38px] place-items-center px-3.5 hover:bg-[var(--bg-subtle)]"
                href={`/#${id}`}
                onClick={(event) => onNavigate(`/#${id}`, event)}
              >
                {label}
              </a>
            ))}
            <a
              className="nav-contact grid place-items-center px-4"
              href="/#contact"
              onClick={(event) => onNavigate('/#contact', event)}
            >
              Contact
            </a>
          </nav>
          <button
            ref={menuButtonRef}
            className="arch-btn menu-toggle flex h-10 w-10 items-center justify-center bg-[var(--bg-card)] md:hidden"
            type="button"
            aria-label="Menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <Icon name="menu" size={20} />
          </button>
        </div>
      </div>
      <nav
        id="mobile-menu"
        className="arch-card mx-auto mt-3 max-w-6xl p-3 text-sm font-medium md:hidden"
        aria-label="Mobile navigation"
        hidden={!menuOpen}
      >
        <div className="grid grid-cols-2 gap-2">
          {links.map(([label, id]) => (
            <a
              key={id}
              className="rounded bg-[var(--bg-subtle)] p-2.5 text-center"
              href={`/#${id}`}
              onClick={(event) => {
                setMenuOpen(false);
                onNavigate(`/#${id}`, event);
              }}
            >
              {label}
            </a>
          ))}
        </div>
        <a
          className="arch-btn accent-btn mt-2 block py-2.5 text-center"
          href="/#contact"
          onClick={(event) => {
            setMenuOpen(false);
            onNavigate('/#contact', event);
          }}
        >
          Contact
        </a>
      </nav>
    </header>
  );
}
