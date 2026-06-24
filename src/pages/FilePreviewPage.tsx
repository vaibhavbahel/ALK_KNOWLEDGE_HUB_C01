import {
  ArrowLeft,
  CalendarDays,
  Download,
  ExternalLink,
  FlaskConical,
  Link2,
  MoreHorizontal,
  UserRound,
  Users,
} from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { FilePreview } from "../components/FilePreview";
import { MetadataBadge } from "../components/MetadataBadge";
import { useToast } from "../components/Toast";
import { TrustBadge } from "../components/TrustBadge";
import { useResearchData } from "../context/ResearchDataContext";
import { experiments } from "../data/experiments";

export function FilePreviewPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showToast } = useToast();
  const { researchFiles } = useResearchData();
  const file = researchFiles.find((item) => item.id === id);

  if (!file) {
    return (
      <div className="empty-state standalone-empty">
        <h2>File not found</h2>
        <button className="btn btn-secondary" onClick={() => navigate("/data-library")}>
          Back to data library
        </button>
      </div>
    );
  }

  const experiment = experiments.find((item) => item.id === file.linkedExperimentId);

  return (
    <div className="file-page">
      <Breadcrumbs
        items={[
          { label: "Data library", to: "/data-library" },
          { label: file.id },
        ]}
      />
      <button className="back-button" onClick={() => navigate(-1)}>
        <ArrowLeft size={15} /> Back
      </button>

      <header className="file-page__header">
        <div>
          <div className="file-page__badges">
            <span className="record-id">{file.format.toUpperCase()}</span>
            <TrustBadge status={file.status} />
          </div>
          <h1>{file.name}</h1>
          <p>{file.preview?.summary}</p>
        </div>
        <div className="file-page__actions">
          {file.type === "tabular" && (
            <button
              className="btn btn-primary"
              onClick={() => navigate(`/compare?dataset=${file.id}`)}
            >
              Use in comparison
            </button>
          )}
          <button
            className="btn btn-secondary"
            onClick={() => showToast("Mock download prepared for the prototype.")}
          >
            <Download size={16} /> Download
          </button>
          <button className="icon-button"><MoreHorizontal size={20} /></button>
        </div>
      </header>

      <div className="file-page__layout">
        <div>
          <FilePreview file={file} />
        </div>
        <aside className="file-metadata-sidebar">
          <section className="content-card metadata-card">
            <span className="eyebrow">File metadata</span>
            <h3>Research context</h3>
            <dl>
              <div>
                <dt><Users size={15} /> Team</dt>
                <dd>{file.team}</dd>
              </div>
              <div>
                <dt><UserRound size={15} /> Owner</dt>
                <dd>{file.owner}</dd>
              </div>
              <div>
                <dt><CalendarDays size={15} /> Registered</dt>
                <dd>{file.date}</dd>
              </div>
              <div>
                <dt><FlaskConical size={15} /> Data type</dt>
                <dd>{file.type.charAt(0).toUpperCase() + file.type.slice(1)} data</dd>
              </div>
            </dl>
          </section>

          <section className="content-card">
            <span className="eyebrow">Shared metadata</span>
            <h3>Extracted labels</h3>
            <div className="metadata-list">
              {Object.entries(file.extractedMetadata).map(([key, value]) => (
                <div key={key}>
                  <span>{key}</span>
                  <strong>{value}</strong>
                </div>
              ))}
            </div>
          </section>

          {experiment && (
            <button className="linked-record-card" onClick={() => navigate(`/experiment/${experiment.id}`)}>
              <Link2 size={18} />
              <div>
                <span>Linked experiment</span>
                <strong>{experiment.title}</strong>
                <small>{experiment.id} · {experiment.team}</small>
              </div>
              <ExternalLink size={15} />
            </button>
          )}

          <div className="chip-row">
            <MetadataBadge tone="green">Searchable</MetadataBadge>
            <MetadataBadge tone="blue">Metadata mapped</MetadataBadge>
          </div>
        </aside>
      </div>
    </div>
  );
}
