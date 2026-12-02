import type { PointerEvent } from 'react';
import { numbers, type Tone } from '../lib/activity';

function ratingTone(rating: number | undefined): Tone {
  if (rating === undefined) return 'unrated';
  if (rating < 1200) return 'gray';
  if (rating < 1400) return 'green';
  if (rating < 1600) return 'cyan';
  if (rating < 1900) return 'blue';
  if (rating < 2100) return 'purple';
  if (rating < 2400) return 'orange';
  return 'red';
}

export function ProblemRatingsChart({
  counts,
  onShowTooltip,
  onHideTooltip,
}: {
  counts: Array<[number | undefined, number]>;
  onShowTooltip: (label: string, event: PointerEvent<HTMLElement>) => void;
  onHideTooltip: () => void;
}) {
  const max = Math.max(1, ...counts.map(([, count]) => count));

  return (
    <section className="chart arch-card">
      <div className="chart-heading">
        <div>
          <h4>Problem Ratings Distribution</h4>
          <p className="chart-note">Unique problems solved, grouped by Codeforces difficulty rating.</p>
        </div>
        <span className="hidden rounded border border-[var(--border-soft)] bg-[var(--bg-subtle)] px-2.5 py-1 font-mono text-xs sm:inline-block">
          Hover or focus to inspect
        </span>
      </div>
      <div className="chart-scroll" aria-label="Codeforces problems solved by difficulty rating" role="region" tabIndex={0}>
        <ul className="bars" style={{ ['--bars' as string]: String(counts.length) }}>
          {counts.map(([rating, count]) => {
            const label = `${rating ?? 'Unrated'} · ${numbers.format(count)} solved`;
            return (
              <li
                key={String(rating ?? 'unrated')}
                tabIndex={0}
                aria-label={label}
                onPointerMove={(event) => onShowTooltip(label, event)}
                onPointerLeave={onHideTooltip}
              >
                <div className="bar-track">
                  <span>{numbers.format(count)}</span>
                  <div
                    className="bar-fill"
                    data-tone={ratingTone(rating)}
                    style={{ ['--height' as string]: `${Math.max(2, (count / max) * 171)}px` }}
                  />
                </div>
                <span className="bar-label">{String(rating ?? 'Unrated')}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
