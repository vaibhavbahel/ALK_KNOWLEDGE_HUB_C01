import type { LucideIcon } from "lucide-react";

export function SummaryMetricCard({
  label,
  value,
  note,
  icon: Icon,
  tone = "blue",
}: {
  label: string;
  value: string;
  note?: string;
  icon: LucideIcon;
  tone?: "blue" | "green" | "amber" | "red";
}) {
  return (
    <div className="metric-card">
      <span className={`metric-card__icon metric-card__icon--${tone}`}>
        <Icon size={19} />
      </span>
      <span className="metric-card__label">{label}</span>
      <strong>{value}</strong>
      {note && <small>{note}</small>}
    </div>
  );
}
