export function SectionTitle({ index, id, title }: { index: string; id: string; title: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="rounded bg-[var(--accent-solid)] px-2.5 py-1 font-mono text-xs font-bold text-[var(--accent-ink)]" aria-hidden="true">
        {index}
      </span>
      <h2 id={id} className="font-display text-2xl font-bold uppercase tracking-tight sm:text-3xl">
        {title}
      </h2>
    </div>
  );
}
