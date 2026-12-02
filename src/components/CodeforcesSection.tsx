import { useCallback, useEffect, useState, type PointerEvent } from 'react';
import { getCodeforcesSnapshot, loadCodeforces, metricValue, type CodeforcesActivityData } from '../lib/activity';
import { activityFallback } from '../lib/activityFallback';
import { profiles } from '../lib/content';
import { Heatmap } from './Heatmap';
import { ProblemRatingsChart } from './ProblemRatingsChart';

export function CodeforcesSection({
  onShowTooltip,
  onHideTooltip,
}: {
  onShowTooltip: (label: string, event: PointerEvent<HTMLElement>) => void;
  onHideTooltip: () => void;
}) {
  const [data, setData] = useState<CodeforcesActivityData>(() => getCodeforcesSnapshot());
  const [syncing, setSyncing] = useState(true);
  const [live, setLive] = useState(false);

  const refresh = useCallback(async () => {
    setSyncing(true);
    try {
      const next = await loadCodeforces();
      setData(next);
      setLive(!next.snapshot);
    } catch {
      setLive(false);
    } finally {
      setSyncing(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const statusText = syncing
    ? `Snapshot (${activityFallback.updatedAt}) · Syncing live…`
    : live
      ? 'Live API ready'
      : `Snapshot · ${activityFallback.updatedAt} (live unavailable)`;

  return (
    <section id="codeforces" className="profile-codeforces" aria-labelledby="codeforces-section-title">
      <header className="mb-7 flex flex-wrap items-center justify-between gap-3">
        <h3 id="codeforces-section-title" className="font-display text-xl font-bold sm:text-2xl">
          Codeforces
        </h3>
        <div className="flex flex-wrap items-center gap-2">
          <div
            className="feed-status inline-flex items-center gap-1.5 rounded border border-[var(--border-color)] bg-[var(--bg-card)] px-2.5 py-1 font-mono text-[11px] font-bold uppercase"
            role="status"
            data-live={live ? 'true' : undefined}
            data-snapshot={!live ? 'true' : undefined}
          >
            {statusText}
          </div>
          <a
            className="arch-btn bg-[var(--bg-card)] px-3 py-1 font-mono text-xs font-bold uppercase text-[var(--link-blue)]"
            href={profiles.codeforces}
            target="_blank"
            rel="noopener noreferrer"
          >
            Profile <span aria-hidden="true">&rarr;</span>
            <span className="sr-only"> on Codeforces</span>
          </a>
        </div>
      </header>

      <dl className="metrics">
        {data.items.map(([label, value]) => (
          <div key={label} className={label === 'Peak rank' ? 'arch-card metric metric-rank' : 'arch-card metric'}>
            <dt>{label}</dt>
            <dd>{metricValue(value)}</dd>
          </div>
        ))}
      </dl>

      <div>
        <Heatmap
          title="Rating-Based Heatmap"
          caption="Each cell shows the highest-rated new Codeforces solve for that day."
          dates={data.dates}
          years={data.years}
          anchorMs={data.anchorMs}
          onShowTooltip={onShowTooltip}
          onHideTooltip={onHideTooltip}
        />
        {data.counts.length > 0 && (
          <ProblemRatingsChart
            counts={data.counts}
            onShowTooltip={onShowTooltip}
            onHideTooltip={onHideTooltip}
          />
        )}
      </div>

      {!syncing && !live && (
        <button
          className="arch-btn retry mt-4 bg-[var(--bg-card)] px-3 py-1.5 font-mono text-xs font-bold"
          type="button"
          onClick={() => void refresh()}
        >
          Retry live data
        </button>
      )}
    </section>
  );
}
