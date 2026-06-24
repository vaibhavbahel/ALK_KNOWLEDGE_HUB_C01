import { ArrowRight, CalendarDays, FlaskConical, Users } from "lucide-react";
import { Link } from "react-router-dom";
import type { Experiment } from "../types";
import { MetadataBadge } from "./MetadataBadge";
import { TrustBadge } from "./TrustBadge";

export function ExperimentCard({
  experiment,
  compact = false,
}: {
  experiment: Experiment;
  compact?: boolean;
}) {
  return (
    <Link
      to={`/experiment/${experiment.id}`}
      className={`experiment-card ${compact ? "experiment-card--compact" : ""}`}
    >
      <div className="experiment-card__topline">
        <span className="eyebrow">{experiment.id}</span>
        <TrustBadge status={experiment.trustLevel} />
      </div>
      <h3>{experiment.title}</h3>
      <p>{experiment.summary}</p>
      <div className="chip-row">
        {experiment.method.slice(0, 2).map((method) => (
          <MetadataBadge key={method} tone="blue">
            {method}
          </MetadataBadge>
        ))}
        <MetadataBadge>{experiment.sampleType}</MetadataBadge>
      </div>
      <div className="experiment-card__meta">
        <span>
          <FlaskConical size={14} /> {experiment.material}
        </span>
        <span>
          <Users size={14} /> {experiment.team}
        </span>
        <span>
          <CalendarDays size={14} />{" "}
          {new Date(experiment.date).toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          })}
        </span>
      </div>
      <span className="card-link">
        Open experiment <ArrowRight size={15} />
      </span>
    </Link>
  );
}
