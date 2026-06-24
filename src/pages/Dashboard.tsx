import {
  ArrowRight,
  BarChart3,
  CalendarClock,
  Database,
  FileUp,
  FlaskConical,
  Layers3,
  Library,
  Search,
  Sparkles,
  Users,
  UsersRound,
} from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ExperimentCard } from "../components/ExperimentCard";
import { FileCard } from "../components/FileCard";
import { SearchBar } from "../components/SearchBar";
import { useResearchData } from "../context/ResearchDataContext";
import { experiments } from "../data/experiments";

const quickActions = [
  {
    title: "Search knowledge",
    description: "Find experiments, methods, and files",
    icon: Search,
    to: "/search",
    tone: "blue",
  },
  {
    title: "Compare datasets",
    description: "Review pilot vs reference trends",
    icon: BarChart3,
    to: "/compare",
    tone: "green",
  },
  {
    title: "Register research data",
    description: "Map files to shared metadata",
    icon: FileUp,
    to: "/upload",
    tone: "purple",
  },
  {
    title: "Use a template",
    description: "Start from an approved structure",
    icon: Library,
    to: "/templates",
    tone: "amber",
  },
  {
    title: "Research group",
    description: "Inspect members and shared projects",
    icon: UsersRound,
    to: "/research-group",
    tone: "green",
  },
];

export function Dashboard() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const { researchFiles } = useResearchData();

  const submitSearch = () => {
    navigate(`/search${query ? `?q=${encodeURIComponent(query)}` : ""}`);
  };

  return (
    <div className="dashboard-page">
      <section className="dashboard-hero">
        <div className="dashboard-hero__content">
          <div className="welcome-row">
            <span className="eyebrow eyebrow--light">Good morning, Mikkel</span>
            <span className="live-pill">
              <i /> Workspace active
            </span>
          </div>
          <h1>Find the research signal,<br />not just the file.</h1>
          <p>
            Search connected experiments, trusted datasets, methods, images, and team knowledge
            from one shared R&D workspace.
          </p>
          <SearchBar
            value={query}
            onChange={setQuery}
            onSubmit={submitSearch}
            placeholder="Try “birch allergen stability pilot batch”"
          />
          <div className="hero-suggestions">
            <span>Suggested:</span>
            {["Birch stability", "ELISA protocol", "Pilot Batch 03"].map((item) => (
              <button key={item} onClick={() => setQuery(item)}>
                {item}
              </button>
            ))}
          </div>
        </div>
        <div className="dashboard-hero__visual">
          <div className="knowledge-orbit">
            <div className="orbit orbit--outer" />
            <div className="orbit orbit--inner" />
            <span className="orbit-node orbit-node--1">
              <Database size={17} />
            </span>
            <span className="orbit-node orbit-node--2">
              <FlaskConical size={17} />
            </span>
            <span className="orbit-node orbit-node--3">
              <Layers3 size={17} />
            </span>
            <div className="orbit-center">
              <Sparkles size={24} />
              <strong>184</strong>
              <span>connected items</span>
            </div>
          </div>
        </div>
      </section>

      <section className="context-card">
        <div className="context-card__icon">
          <FlaskConical size={23} />
        </div>
        <div className="context-card__main">
          <div className="section-title-row">
            <div>
              <span className="eyebrow">Current research context</span>
              <h2>ALK-402 Pilot Formulation</h2>
            </div>
            <button className="text-button">
              Edit context <ArrowRight size={14} />
            </button>
          </div>
          <div className="context-grid">
            <div>
              <span>Current task</span>
              <strong>Analyze active pilot stability data</strong>
            </div>
            <div>
              <span>Team</span>
              <strong><Users size={14} /> Formulation R&D</strong>
            </div>
            <div>
              <span>Material</span>
              <strong>Birch allergen extract</strong>
            </div>
            <div>
              <span>Experiment type</span>
              <strong>Pilot batch stability</strong>
            </div>
          </div>
        </div>
        <div className="context-card__signal">
          <Sparkles size={18} />
          <strong>Context is improving your results</strong>
          <span>Search suggestions use 4 active signals.</span>
        </div>
      </section>

      <section className="quick-actions-grid">
        {quickActions.map(({ title, description, icon: Icon, to, tone }) => (
          <button key={title} className="quick-action" onClick={() => navigate(to)}>
            <span className={`quick-action__icon quick-action__icon--${tone}`}>
              <Icon size={20} />
            </span>
            <span>
              <strong>{title}</strong>
              <small>{description}</small>
            </span>
            <ArrowRight size={17} />
          </button>
        ))}
      </section>

      <div className="dashboard-columns">
        <section>
          <div className="section-title-row">
            <div>
              <span className="eyebrow">Based on your active work</span>
              <h2>Recommended experiments</h2>
            </div>
            <button className="text-button" onClick={() => navigate("/search")}>
              View all <ArrowRight size={14} />
            </button>
          </div>
          <div className="experiment-list">
            {experiments.slice(0, 3).map((experiment) => (
              <ExperimentCard key={experiment.id} experiment={experiment} compact />
            ))}
          </div>
        </section>
        <aside>
          <div className="section-title-row">
            <div>
              <span className="eyebrow">Across your teams</span>
              <h2>Recent knowledge</h2>
            </div>
          </div>
          <div className="recent-files-panel">
            {researchFiles.slice(0, 4).map((file) => (
              <FileCard key={file.id} file={file} compact />
            ))}
          </div>
          <div className="activity-summary">
            <CalendarClock size={18} />
            <div>
              <strong>12 new items this week</strong>
              <span>4 validated · 3 linked to ALK-402</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
