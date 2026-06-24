import {
  ArrowLeft,
  BarChart3,
  Bookmark,
  CalendarDays,
  ClipboardCopy,
  FlaskConical,
  FolderKanban,
  Link2,
  MessageSquareText,
  UserRound,
  Users,
} from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { ExperimentCard } from "../components/ExperimentCard";
import { FileCard } from "../components/FileCard";
import { MetadataBadge } from "../components/MetadataBadge";
import { useToast } from "../components/Toast";
import { TrustBadge } from "../components/TrustBadge";
import { useResearchData } from "../context/ResearchDataContext";
import { experiments } from "../data/experiments";

const fileGroupLabels: Record<string, string> = {
  tabular: "Tabular datasets",
  text: "Text documents",
  image: "Images",
  audio: "Audio recordings",
  analysis: "Analysis files",
  package: "Research packages",
};

export function ExperimentDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showToast } = useToast();
  const { researchFiles } = useResearchData();
  const experiment = experiments.find((item) => item.id === id);

  if (!experiment) {
    return (
      <div className="empty-state standalone-empty">
        <FlaskConical size={34} />
        <h2>Experiment not found</h2>
        <button className="btn btn-secondary" onClick={() => navigate("/search")}>
          Back to search
        </button>
      </div>
    );
  }

  const linkedFiles = researchFiles.filter(
    (file) =>
      experiment.linkedFileIds.includes(file.id) || file.linkedExperimentId === experiment.id,
  );
  const related = experiments.filter((item) => experiment.relatedExperimentIds.includes(item.id));

  return (
    <div className="detail-page">
      <Breadcrumbs items={[{ label: "Search", to: "/search" }, { label: experiment.id }]} />
      <button className="back-button" onClick={() => navigate(-1)}>
        <ArrowLeft size={15} /> Back
      </button>

      <section className="detail-hero">
        <div className="detail-hero__main">
          <div className="detail-hero__badges">
            <span className="record-id">{experiment.id}</span>
            <TrustBadge status={experiment.status} />
            <TrustBadge status={experiment.trustLevel} />
          </div>
          <h1>{experiment.title}</h1>
          <p>{experiment.summary}</p>
          <div className="chip-row">
            {experiment.method.map((method) => (
              <MetadataBadge key={method} tone="blue">
                {method}
              </MetadataBadge>
            ))}
            <MetadataBadge tone="green">{experiment.sampleType}</MetadataBadge>
            <MetadataBadge>{experiment.material}</MetadataBadge>
          </div>
        </div>
        <div className="detail-hero__actions">
          <button className="btn btn-primary" onClick={() => navigate("/compare")}>
            <BarChart3 size={17} /> Compare with active pilot data
          </button>
          <button
            className="btn btn-secondary"
            onClick={() => showToast("Experiment saved to ALK-402 Pilot Formulation workspace.")}
          >
            <Bookmark size={17} /> Save to current project
          </button>
          <button className="btn btn-ghost" onClick={() => navigate("/templates")}>
            <ClipboardCopy size={17} /> Reuse method template
          </button>
        </div>
      </section>

      <div className="detail-layout">
        <div className="detail-main">
          <section className="content-card">
            <div className="content-card__header">
              <div>
                <span className="eyebrow">Research intent</span>
                <h2>Objective</h2>
              </div>
            </div>
            <p className="objective-text">{experiment.objective}</p>
          </section>

          <section className="content-card">
            <div className="content-card__header">
              <div>
                <span className="eyebrow">Connected knowledge</span>
                <h2>Linked research files</h2>
              </div>
              <span className="count-badge">{linkedFiles.length} files</span>
            </div>
            {Object.entries(fileGroupLabels).map(([type, label]) => {
              const files = linkedFiles.filter((file) => file.type === type);
              if (!files.length) return null;
              return (
                <div className="linked-file-group" key={type}>
                  <div className="linked-file-group__title">
                    <h3>{label}</h3>
                    <span>{files.length}</span>
                  </div>
                  <div className="linked-files-grid">
                    {files.map((file) => (
                      <FileCard key={file.id} file={file} compact />
                    ))}
                  </div>
                </div>
              );
            })}
          </section>

          <section className="content-card">
            <div className="content-card__header">
              <div>
                <span className="eyebrow">Team knowledge</span>
                <h2>Comments and interpretation</h2>
              </div>
              <MessageSquareText size={20} />
            </div>
            <div className="comments-list">
              {experiment.comments.length ? (
                experiment.comments.map((comment) => (
                  <article className="comment" key={`${comment.author}-${comment.date}`}>
                    <span className="comment__avatar">
                      {comment.author
                        .split(" ")
                        .map((part) => part[0])
                        .join("")}
                    </span>
                    <div>
                      <div className="comment__header">
                        <strong>{comment.author}</strong>
                        <span>{comment.team}</span>
                        <time>{comment.date}</time>
                      </div>
                      <p>{comment.text}</p>
                    </div>
                  </article>
                ))
              ) : (
                <p className="muted">No comments have been added yet.</p>
              )}
            </div>
          </section>

          {related.length > 0 && (
            <section>
              <div className="section-title-row">
                <div>
                  <span className="eyebrow">Shared methods and material</span>
                  <h2>Related experiments</h2>
                </div>
              </div>
              <div className="result-card-grid result-card-grid--experiments">
                {related.map((item) => (
                  <ExperimentCard key={item.id} experiment={item} />
                ))}
              </div>
            </section>
          )}
        </div>

        <aside className="detail-sidebar">
          <section className="content-card metadata-card">
            <span className="eyebrow">Record metadata</span>
            <h3>Experiment details</h3>
            <dl>
              <div>
                <dt><FolderKanban size={15} /> Project</dt>
                <dd>{experiment.project}</dd>
              </div>
              <div>
                <dt><Users size={15} /> Team</dt>
                <dd>{experiment.team}</dd>
              </div>
              <div>
                <dt><UserRound size={15} /> Owner</dt>
                <dd>{experiment.owner}</dd>
              </div>
              <div>
                <dt><CalendarDays size={15} /> Date</dt>
                <dd>{experiment.date}</dd>
              </div>
              <div>
                <dt><FlaskConical size={15} /> Sample type</dt>
                <dd>{experiment.sampleType}</dd>
              </div>
            </dl>
          </section>
          <section className="traceability-card">
            <Link2 size={19} />
            <div>
              <strong>Traceability complete</strong>
              <p>All derived files link back to this experiment record and its shared metadata.</p>
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}
