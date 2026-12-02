export type TooltipState = {
  text: string;
  x: number;
  y: number;
} | null;

export function ChartTooltip({ tooltip }: { tooltip: TooltipState }) {
  if (!tooltip) {
    return <div id="chart-tooltip" className="chart-tooltip" aria-hidden="true" hidden />;
  }

  return (
    <div
      id="chart-tooltip"
      className="chart-tooltip"
      aria-hidden="true"
      style={{
        left: `${tooltip.x}px`,
        top: `${tooltip.y}px`,
      }}
    >
      {tooltip.text}
    </div>
  );
}
