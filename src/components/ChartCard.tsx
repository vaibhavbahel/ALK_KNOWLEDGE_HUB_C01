import { MoreHorizontal } from "lucide-react";
import type { ReactNode } from "react";

export function ChartCard({
  title,
  subtitle,
  children,
  className = "",
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`chart-card ${className}`}>
      <div className="chart-card__header">
        <div>
          <h3>{title}</h3>
          {subtitle && <p>{subtitle}</p>}
        </div>
        <button aria-label="Chart options" className="icon-button">
          <MoreHorizontal size={20} />
        </button>
      </div>
      <div className="chart-card__body">{children}</div>
    </section>
  );
}
