import { useCallback, useEffect, useState, type PointerEvent } from 'react';
import { activityStatus, getLeetCodeSnapshot, loadLeetCode, metricValue } from '../lib/activity';
import { profiles } from '../lib/content';
import { Heatmap } from './Heatmap';

export function LeetCodeSection({
  onShowTooltip,
  onHideTooltip,
}: {
  onShowTooltip: (label: string, event: PointerEvent<HTMLElement>) => void;
  onHideTooltip: () => void;
}) {
  const [data, setData] = useState(getLeetCodeSnapshot);
  const [syncing, setSyncing] = useState(true);

  const refresh = useCallback(async () => {
    setSyncing(true);
    try {
      setData(await loadLeetCode());
    } catch {
      setData(getLeetCodeSnapshot());
    } finally {
      setSyncing(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const live = !syncing && data.source === 'live';
  const metrics = [
    ['Solved', data.totalSolved] as const,
    ...data.items,
    ...(data.highlight ? [data.highlight] : []),
  ];

  return (
    <section id="leetcode" className="arch-card activity-profile profile-leetcode mt-8 p-5 sm:p-6" aria-labelledby="leetcode-title">
      <header className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-soft)] pb-4">
        <h3 id="leetcode-title" className="font-display text-xl font-bold sm:text-2xl">LeetCode</h3>
        <p
          role="status"
          className="feed-status inline-flex items-center gap-1.5 border border-[var(--border-soft)] px-2.5 py-1 font-mono text-[11px] font-bold uppercase"
          data-live={live ? 'true' : undefined}
          data-snapshot={!live ? 'true' : undefined}
        >
          {activityStatus(data.source, syncing)}
        </p>
      </header>
      <dl className="metrics">
        {metrics.map(([label, value]) => (
          <div key={label} className="metric">
            <dt>{label}</dt>
            <dd>{metricValue(value)}</dd>
          </div>
        ))}
      </dl>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(14rem,1fr)_minmax(0,2fr)]">
        <div className="chart">
          <div className="chart-heading"><h4>Problems by difficulty</h4></div>
          <ul className="space-y-3">
            {data.difficulties.map(({ label, solved, total, tone }) => (
              <li key={label} className="space-y-1">
                <div className="flex flex-wrap items-center justify-between gap-x-2 text-sm">
                  <span className="font-semibold">{label}</span>
                  <span className="font-mono text-xs text-[var(--ink-muted)]">{metricValue(solved)} / {metricValue(total)}</span>
                </div>
                <progress className="difficulty-progress" data-tone={tone} value={solved} max={total} aria-label={`${label} problems solved`} />
              </li>
            ))}
          </ul>
        </div>
        <Heatmap
          title="Submissions (last 52 weeks)"
          dates={data.dates}
          anchorMs={data.anchorMs}
          showMonths
          showScaleLegend
          onShowTooltip={onShowTooltip}
          onHideTooltip={onHideTooltip}
        />
      </div>

      <div className="mt-4 flex flex-wrap justify-end gap-2">
        {!syncing && !live && (
          <button
            className="arch-btn bg-[var(--bg-card)] px-3 py-1.5 font-mono text-xs font-bold"
            type="button"
            onClick={() => void refresh()}
          >
            Retry live data
          </button>
        )}
        <a className="arch-btn accent-btn px-3 py-1.5 font-mono text-xs font-bold" href={profiles.leetcode} target="_blank" rel="noopener noreferrer">
          View LeetCode <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
}
