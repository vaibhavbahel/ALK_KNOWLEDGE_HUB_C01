import {
  ArrowRight,
  AudioLines,
  BarChart3,
  FileImage,
  FileSpreadsheet,
  FlaskConical,
  Microscope,
  Search,
} from "lucide-react";
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useToast } from "../components/Toast";
import { templates } from "../data/templates";

const templateIcons = [FlaskConical, FileSpreadsheet, BarChart3, Microscope, FileImage, AudioLines];

export function TemplatesPage() {
  const [query, setQuery] = useState("");
  const { showToast } = useToast();
  const navigate = useNavigate();

  const filtered = useMemo(
    () =>
      templates.filter((template) =>
        [template.name, template.useCase, ...template.requiredMetadata]
          .join(" ")
          .toLowerCase()
          .includes(query.toLowerCase()),
      ),
    [query],
  );

  const handleUseTemplate = (name: string) => {
    showToast(`${name} loaded.`);
    window.setTimeout(() => navigate("/upload"), 600);
  };

  return (
    <div className="templates-page">
      <div className="templates-hero">
        <div>
          <span className="eyebrow eyebrow--light">Reusable research structures</span>
          <h1>Start with shared context built in.</h1>
          <p>
            Templates reduce setup time and make experiments easier to compare, find, and reuse
            across teams.
          </p>
        </div>
        <div className="templates-search">
          <Search size={18} />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Find a template…"
          />
        </div>
      </div>

      <div className="template-summary-row">
        <div><strong>{templates.length}</strong><span>shared templates</span></div>
        <div><strong>42</strong><span>experiments created</span></div>
        <div><strong>8</strong><span>teams contributing</span></div>
      </div>

      <div className="template-grid">
        {filtered.map((template, index) => {
          const Icon = templateIcons[index % templateIcons.length];
          return (
            <article className={`template-card template-card--${template.accent}`} key={template.id}>
              <div className="template-card__top">
                <span className="template-card__icon"><Icon size={22} /></span>
                <span className="template-card__id">{template.id}</span>
              </div>
              <h2>{template.name}</h2>
              <p>{template.useCase}</p>
              <div className="template-card__section">
                <span>Required metadata</span>
                <div className="template-fields">
                  {template.requiredMetadata.map((field) => <span key={field}>{field}</span>)}
                </div>
              </div>
              <div className="template-card__section">
                <span>Supported files</span>
                <div className="file-format-row">
                  {template.supportedFileTypes.map((format) => <span key={format}>{format}</span>)}
                </div>
              </div>
              <button className="btn btn-secondary btn-block" onClick={() => handleUseTemplate(template.name)}>
                Use template <ArrowRight size={16} />
              </button>
            </article>
          );
        })}
      </div>
    </div>
  );
}
