import type { MouseEvent, ReactNode } from 'react';
import { Header } from './Header';
import { profiles } from '../lib/content';

export function Layout({
  children,
  onNavigate,
}: {
  children: ReactNode;
  onNavigate: (href: string, event?: MouseEvent<HTMLAnchorElement>) => void;
}) {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to main content
      </a>
      <Header onNavigate={onNavigate} />
      <main id="main" tabIndex={-1}>{children}</main>
      <footer className="border-t border-[var(--border-soft)] bg-[var(--bg-card)] px-4 py-8 sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 text-sm text-[var(--ink-muted)] sm:flex-row">
          <div>&copy; 2026 Saood Ali</div>
          <div className="text-center">
            IIIT Lucknow &bull;{' '}
            <a className="text-link" href={`mailto:${profiles.email}`}>
              {profiles.email}
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
