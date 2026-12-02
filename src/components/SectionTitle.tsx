export function SectionTitle({ id, title }: { id: string; title: string }) {
  return (
    <h2 id={id} className="section-title font-display font-bold">
      {title}
    </h2>
  );
}
