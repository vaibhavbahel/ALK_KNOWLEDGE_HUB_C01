import { ArrowUpRight, CalendarDays, FlaskConical } from "lucide-react";
import { Link } from "react-router-dom";
import { experiments } from "../data/experiments";
import type { ResearchFile } from "../types";
import { DataTypeIcon } from "./DataTypeIcon";
import { TrustBadge } from "./TrustBadge";

const typeLabels: Record<string, string> = {
  tabular: "Tabular dataset",
  text: "Document",
  image: "Image data",
  audio: "Audio note",
  package: "File package",
  analysis: "Analysis file",
};

export function FileCard({
  file,
  compact = false,
}: {
  file: ResearchFile;
  compact?: boolean;
}) {
  const experiment = experiments.find((item) => item.id === file.linkedExperimentId);

  return (
    <Link to={`/file/${file.id}`} className={`file-card ${compact ? "file-card--compact" : ""}`}>
      <div className="file-card__header">
        <DataTypeIcon type={file.type} />
        <div>
          <span className="file-card__type">
            {typeLabels[file.type]} · {file.format.toUpperCase()}
          </span>
          <h3>{file.name}</h3>
        </div>
        <ArrowUpRight className="file-card__arrow" size={18} />
      </div>
      {!compact && <p>{file.preview?.summary ?? file.searchableText}</p>}
      <div className="file-card__badges">
        <TrustBadge status={file.status} />
        {file.extractedMetadata.Method && (
          <span className="mini-chip">{file.extractedMetadata.Method}</span>
        )}
      </div>
      <div className="file-card__footer">
        <span>
          <FlaskConical size={13} /> {experiment?.title ?? file.linkedExperimentId}
        </span>
        <span>
          <CalendarDays size={13} /> {file.date}
        </span>
      </div>
    </Link>
  );
}
