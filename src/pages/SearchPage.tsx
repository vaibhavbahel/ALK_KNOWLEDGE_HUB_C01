import { ChevronDown, Filter, Sparkles, WandSparkles } from "lucide-react";
import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { ExperimentCard } from "../components/ExperimentCard";
import { FileCard } from "../components/FileCard";
import { FilterPanel } from "../components/FilterPanel";
import { SearchBar } from "../components/SearchBar";
import { useToast } from "../components/Toast";
import { useResearchData } from "../context/ResearchDataContext";
import { experiments } from "../data/experiments";
import type { SearchFilters } from "../types";
import { emptyFilters, filterExperiment, filterFile } from "../utils/filters";
import { matchesExperiment, matchesFile } from "../utils/search";

const groupLabels: Record<string, string> = {
  tabular: "Datasets",
  text: "Documents",
  image: "Images",
  audio: "Audio recordings",
  analysis: "Analysis files",
  package: "Research packages",
};

export function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") ?? "");
  const [filters, setFilters] = useState<SearchFilters>(emptyFilters);
  const { showToast } = useToast();
  const { researchFiles } = useResearchData();

  const filteredExperiments = useMemo(
    () => experiments.filter((item) => matchesExperiment(item, query) && filterExperiment(item, filters)),
    [query, filters],
  );
  const filteredFiles = useMemo(
    () => researchFiles.filter((item) => matchesFile(item, query) && filterFile(item, filters)),
    [query, filters, researchFiles],
  );

  const applySuggested = () => {
    setFilters({
      ...emptyFilters,
      method: ["ELISA", "HPLC"],
      sampleType: ["Pilot batch", "Wet-lab reference"],
      status: ["Completed"],
      trustLevel: ["Validated", "Approved"],
      dataType: ["tabular", "text", "image", "audio"],
    });
    showToast("Suggested filters applied.");
  };

  const submit = () => {
    setSearchParams(query ? { q: query } : {});
  };

  const resultCount = filteredExperiments.length + filteredFiles.length;

  return (
    <div className="search-page">
      <div className="page-heading">
        <div>
          <span className="eyebrow">Guided knowledge discovery</span>
          <h1>Search the Knowledge Hub</h1>
          <p>Find connected research records and content across teams, systems, and file formats.</p>
        </div>
      </div>

      <SearchBar value={query} onChange={setQuery} onSubmit={submit} showFilterButton />

      <section className="suggestion-panel">
        <div className="suggestion-panel__icon">
          <WandSparkles size={23} />
        </div>
        <div className="suggestion-panel__content">
          <div>
            <span className="eyebrow">Context-aware suggestion</span>
            <h3>Focus this search on pilot batch stability</h3>
            <p>
              Because you’re analyzing active pilot data, the hub can prioritize trusted historical
              evidence that is methodologically comparable.
            </p>
          </div>
          <ul>
            <li>Prioritize validated or approved knowledge</li>
            <li>Include ELISA and HPLC methods</li>
            <li>Include pilot batch and wet-lab references</li>
            <li>Exclude exploratory draft files</li>
          </ul>
        </div>
        <button className="btn btn-primary" onClick={applySuggested}>
          <Sparkles size={16} /> Apply suggested filters
        </button>
      </section>

      <div className="search-layout">
        <FilterPanel filters={filters} onChange={setFilters} onReset={() => setFilters(emptyFilters)} />
        <section className="results-panel">
          <div className="results-toolbar">
            <div>
              <h2>{resultCount} results</h2>
              <span>
                {query ? (
                  <>for “{query}”</>
                ) : (
                  <>across all connected knowledge</>
                )}
              </span>
            </div>
            <button className="sort-button">
              Most relevant <ChevronDown size={15} />
            </button>
          </div>

          {resultCount === 0 ? (
            <div className="empty-state">
              <Filter size={30} />
              <h3>No matching knowledge found</h3>
              <p>Try removing a filter or using a broader research term.</p>
              <button className="btn btn-secondary" onClick={() => setFilters(emptyFilters)}>
                Clear filters
              </button>
            </div>
          ) : (
            <>
              {filteredExperiments.length > 0 && (
                <div className="result-group">
                  <div className="result-group__title">
                    <h3>Experiments</h3>
                    <span>{filteredExperiments.length}</span>
                  </div>
                  <div className="result-card-grid result-card-grid--experiments">
                    {filteredExperiments.map((experiment) => (
                      <ExperimentCard key={experiment.id} experiment={experiment} />
                    ))}
                  </div>
                </div>
              )}

              {Object.entries(groupLabels).map(([type, label]) => {
                const files = filteredFiles.filter((file) => file.type === type);
                if (!files.length) return null;
                return (
                  <div className="result-group" key={type}>
                    <div className="result-group__title">
                      <h3>{label}</h3>
                      <span>{files.length}</span>
                    </div>
                    <div className="result-card-grid">
                      {files.map((file) => (
                        <FileCard key={file.id} file={file} />
                      ))}
                    </div>
                  </div>
                );
              })}
            </>
          )}
        </section>
      </div>
    </div>
  );
}
