import { UnstyledButton } from "@mantine/core";
import { useTheme } from "../themes/useTheme";

// A sunken row of days with a raised tile that glides to the day you pick; dots show how much is due (up to three). Both apps use it.
export type DayStripDay = { key: string; weekday: string; day: number; count: number; label: string };
export function DayStrip({ days, value, onChange, label }: { days: DayStripDay[]; value: string; onChange: (key: string) => void; label: string }) {
  const C = useTheme();
  const at = days.findIndex((d) => d.key === value);
  return (
    <div className="sui-days" role="group" aria-label={label} style={{ gridTemplateColumns: `repeat(${days.length}, minmax(0, 1fr))`, background: C.bgSubtle, borderColor: C.border }}>
      {at >= 0 && <span aria-hidden className="sui-days-tile" style={{ width: `calc((100% - 12px) / ${days.length})`, transform: `translateX(${at * 100}%)`, background: C.bgSurface }} />}
      {days.map((d) => (
        <UnstyledButton key={d.key} className="sui-day" aria-pressed={d.key === value} aria-label={`${d.label}, ${d.count} due`} onClick={() => onChange(d.key)} style={{ color: C.textPrimary }}>
          <span className="sui-day-name" style={{ color: C.textSecondary }}>{d.weekday}</span>
          <span className="sui-day-num">{d.day}</span>
          <span className="sui-day-dots" style={{ color: C.accent }}>{Array.from({ length: Math.min(d.count, 3) }, (_, i) => <i key={i} />)}</span>
        </UnstyledButton>
      ))}
    </div>
  );
}
