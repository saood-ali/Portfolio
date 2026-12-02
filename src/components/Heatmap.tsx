import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { DAY, fullDate, key, levels, month, ratingLegend, type Day } from '../lib/activity';

type HeatmapProps = {
  title: string;
  caption?: string;
  dates: Map<string, Day>;
  years?: number[];
  anchorMs?: number;
  showMonths?: boolean;
  showScaleLegend?: boolean;
  onShowTooltip: (label: string, event: PointerEvent<HTMLElement>) => void;
  onHideTooltip: () => void;
};

export function Heatmap({
  title,
  caption,
  dates,
  years,
  anchorMs,
  showMonths = Boolean(years),
  showScaleLegend = false,
  onShowTooltip,
  onHideTooltip,
}: HeatmapProps) {
  const [selectedYear, setSelectedYear] = useState<number | undefined>(years?.[0]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [focusedDate, setFocusedDate] = useState<string | null>(null);
  const [readout, setReadout] = useState('');

  const dropdownRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const optionRefs = useRef<Array<HTMLLIElement | null>>([]);
  const cellRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    if (years && (selectedYear === undefined || !years.includes(selectedYear))) {
      setSelectedYear(years[0]);
    }
  }, [years, selectedYear]);

  useEffect(() => {
    if (!menuOpen) return;
    function onOutsideClick(event: MouseEvent) {
      if (event.target instanceof Node && !dropdownRef.current?.contains(event.target)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener('click', onOutsideClick);
    return () => document.removeEventListener('click', onOutsideClick);
  }, [menuOpen]);

  const now = anchorMs !== undefined ? new Date(anchorMs) : new Date(Date.UTC(2026, 11, 2));
  const today = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  const activeYear = years ? (selectedYear ?? years[0]) : undefined;
  const start = activeYear === undefined ? today - 363 * DAY : Date.UTC(activeYear, 0, 1);
  const end = activeYear === undefined ? today : Date.UTC(activeYear, 11, 31);
  const startWeek = start - new Date(start).getUTCDay() * DAY;
  const weeks = Math.floor((end - startWeek) / (7 * DAY)) + 1;

  const monthLabels: Array<{ text: string; week: number }> = [];
  const cells: Array<{ dateKey: string; label: string; week: number; row: number; tone?: Day['tone'] }> = [];

  for (let day = start; day <= end; day += DAY) {
    const date = new Date(day);
    const offset = Math.round((day - startWeek) / DAY);
    const week = Math.floor(offset / 7) + (years ? 2 : 1);
    if (showMonths && date.getUTCDate() === 1) {
      monthLabels.push({ text: month.format(day), week });
    }
    if (day > today) continue;
    const dateKey = key(day);
    const entry = dates.get(dateKey);
    cells.push({
      dateKey,
      label: `${fullDate.format(day)} · ${entry?.label ?? 'No activity'}`,
      week,
      row: (offset % 7) + (showMonths ? 2 : 1),
      tone: entry?.tone,
    });
  }

  function openMenu() {
    setMenuOpen(true);
    window.requestAnimationFrame(() => {
      const idx = years ? Math.max(0, years.indexOf(activeYear!)) : 0;
      optionRefs.current[idx]?.focus();
    });
  }

  function selectYear(year: number) {
    setSelectedYear(year);
    setFocusedDate(null);
    setReadout('');
    setMenuOpen(false);
    triggerRef.current?.focus();
  }

  const gridClass = years ? 'heatmap heatmap-rating' : showMonths ? 'heatmap heatmap-months' : 'heatmap';
  const activeTabKey = focusedDate ?? cells[0]?.dateKey;

  return (
    <section className={caption ? 'chart arch-card' : 'chart'}>
      <div className="chart-heading">
        <div>
          <h4>{title}</h4>
          {caption && <p className="chart-note">{caption}</p>}
        </div>
        {years && activeYear !== undefined && (
          <div className="flex items-center gap-2 font-mono text-xs font-semibold text-[var(--ink-muted)]">
            <span id="cf-year-label">Year:</span>
            <div ref={dropdownRef} className="year-select">
              <button
                ref={triggerRef}
                type="button"
                className="arch-btn year-trigger"
                aria-haspopup="listbox"
                aria-expanded={menuOpen}
                aria-labelledby="cf-year-label cf-year-value"
                onClick={() => (menuOpen ? setMenuOpen(false) : openMenu())}
                onKeyDown={(event) => {
                  if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
                    event.preventDefault();
                    openMenu();
                  }
                }}
              >
                <span id="cf-year-value">{activeYear}</span>
                <svg
                  viewBox="0 0 16 16"
                  width="12"
                  height="12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m4 6 4 4 4-4" />
                </svg>
              </button>
              <ul className="arch-card year-menu" role="listbox" aria-labelledby="cf-year-label" hidden={!menuOpen}>
                {years.map((year, idx) => (
                  <li
                    key={year}
                    ref={(el) => {
                      optionRefs.current[idx] = el;
                    }}
                    className="year-option"
                    role="option"
                    tabIndex={-1}
                    aria-selected={year === activeYear}
                    onClick={() => selectYear(year)}
                    onKeyDown={(event) => {
                      if (event.key === 'ArrowDown') {
                        event.preventDefault();
                        optionRefs.current[Math.min(years.length - 1, idx + 1)]?.focus();
                      } else if (event.key === 'ArrowUp') {
                        event.preventDefault();
                        optionRefs.current[Math.max(0, idx - 1)]?.focus();
                      } else if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault();
                        selectYear(year);
                      } else if (event.key === 'Escape') {
                        event.preventDefault();
                        setMenuOpen(false);
                        triggerRef.current?.focus();
                      }
                    }}
                  >
                    {year}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>

      <div className="chart-scroll" aria-label={title} role="region" tabIndex={0}>
        <div className={gridClass} style={{ ['--weeks' as string]: String(weeks) }}>
          {years &&
            ([
              ['Mon', 3],
              ['Wed', 5],
              ['Fri', 7],
            ] as const).map(([name, row]) => (
              <span key={name} className="heat-weekday" style={{ gridArea: `${row} / 1` }} aria-hidden="true">
                {name}
              </span>
            ))}

          {monthLabels.map(({ text, week }) => (
            <span
              key={`${text}-${week}`}
              className="heat-month"
              style={{ gridColumn: String(week), gridRow: '1' }}
              aria-hidden="true"
            >
              {text}
            </span>
          ))}

          {cells.map((cell, index) => (
            <button
              key={cell.dateKey}
              ref={(el) => {
                cellRefs.current[index] = el;
              }}
              type="button"
              className="heat-cell"
              tabIndex={cell.dateKey === activeTabKey ? 0 : -1}
              aria-label={cell.label}
              data-tone={cell.tone}
              style={{ gridColumn: String(cell.week), gridRow: String(cell.row) }}
              onPointerMove={(event) => onShowTooltip(cell.label, event)}
              onPointerLeave={onHideTooltip}
              onFocus={() => {
                setFocusedDate(cell.dateKey);
                setReadout(cell.label);
              }}
              onClick={() => setReadout(cell.label)}
              onKeyDown={(event) => {
                const moves: Record<string, number> = { ArrowUp: -1, ArrowDown: 1, ArrowLeft: -7, ArrowRight: 7 };
                const move = moves[event.key];
                if (move === undefined) return;
                event.preventDefault();
                cellRefs.current[index + move]?.focus();
              }}
            />
          ))}
        </div>
      </div>

      {years && (
        <ul className="legend">
          <li className="font-bold text-[var(--ink-primary)]">Rating Key:</li>
          {ratingLegend.map(([label, tone]) => (
            <li key={label}>
              <span className="legend-swatch" data-tone={tone} aria-hidden="true" />
              {label}
            </li>
          ))}
        </ul>
      )}

      {showScaleLegend && (
        <div className="legend-scale">
          <span>Less</span>
          {[undefined, ...levels].map((tone, index) => (
            <span key={tone ?? `empty-${index}`} className="legend-swatch" data-tone={tone} aria-hidden="true" />
          ))}
          <span>More</span>
        </div>
      )}

      <p className="heat-inspect" aria-live="polite">
        {readout}
      </p>
    </section>
  );
}
