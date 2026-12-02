import { useCallback, useEffect, useState, type PointerEvent } from 'react';
import { getGithubSnapshot, loadGithub, metricValue, type GithubActivityData } from '../lib/activity';
import { activityFallback } from '../lib/activityFallback';
import { Heatmap } from './Heatmap';

export function GithubSection({
  handle,
  url,
  onShowTooltip,
  onHideTooltip,
}: {
  handle: string;
  url: string;
  onShowTooltip: (label: string, event: PointerEvent<HTMLElement>) => void;
  onHideTooltip: () => void;
}) {
  const [data, setData] = useState<GithubActivityData>(() => getGithubSnapshot());
  const [syncing, setSyncing] = useState(true);
  const [live, setLive] = useState(false);

  const refresh = useCallback(async () => {
    setSyncing(true);
    try {
      const next = await loadGithub();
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

  return (
    <article
      className="arch-card activity-profile profile-github flex min-w-0 flex-col justify-between overflow-hidden"
      aria-labelledby="github-title"
    >
      <div className="p-5 sm:p-6">
        <header className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[var(--border-soft)] pb-4">
          <div className="flex items-center gap-3">
            <div
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border-2 border-[var(--border-color)] bg-[var(--bg-subtle)]"
              aria-hidden="true"
            >
              <img
                src="/static/icons/github.svg"
                className="h-5 w-5 object-contain dark:invert"
                alt=""
                width={20}
                height={20}
              />
            </div>
            <div>
              <h3 id="github-title" className="font-display text-lg font-bold leading-tight">
                <span className="sr-only">GitHub · </span>
                {handle}
              </h3>
              <p className="provider-label font-mono text-[11px] font-semibold uppercase">Open source &amp; systems</p>
            </div>
          </div>
          <div className="text-right">
            <p className="profile-figure">
              <strong>{metricValue(data.highlight[1])}</strong>
              <small>{data.highlight[0]}</small>
            </p>
          </div>
        </header>

        {(!live || syncing) && (
          <p className="feed-status" role="status" data-snapshot="true">
            {syncing
              ? `Snapshot (${activityFallback.updatedAt}) · Syncing live…`
              : `Snapshot · ${activityFallback.updatedAt} (live unavailable)`}
          </p>
        )}

        <dl className="metrics">
          {data.items.map(([label, value]) => (
            <div key={label} className="metric">
              <dt>{label}</dt>
              <dd>{metricValue(value)}</dd>
            </div>
          ))}
        </dl>

        <Heatmap
          title="Contribution Matrix (52 Weeks)"
          dates={data.dates}
          anchorMs={data.anchorMs}
          showMonths
          showScaleLegend
          onShowTooltip={onShowTooltip}
          onHideTooltip={onHideTooltip}
        />

        {!syncing && !live && (
          <button
            className="arch-btn retry mt-4 bg-[var(--bg-card)] px-3 py-1.5 font-mono text-xs font-bold"
            type="button"
            onClick={() => void refresh()}
          >
            Retry live data
          </button>
        )}
      </div>
      <footer className="flex flex-wrap items-center justify-end gap-2 border-t-2 border-[var(--border-soft)] bg-[var(--bg-subtle)] px-5 py-3 font-mono text-xs">
        <a
          className="arch-btn accent-btn px-3.5 py-1.5 text-[11px] font-bold uppercase"
          href={url}
          target="_blank"
          rel="noopener noreferrer"
        >
          View GitHub <span aria-hidden="true">&rarr;</span>
        </a>
      </footer>
    </article>
  );
}
