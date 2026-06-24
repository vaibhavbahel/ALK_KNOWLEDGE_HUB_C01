import { Database, Grid2X2, List, SlidersHorizontal } from "lucide-react";
import { useMemo, useState } from "react";
import { FileCard } from "../components/FileCard";
import { SearchBar } from "../components/SearchBar";
import { useResearchData } from "../context/ResearchDataContext";

const fileTypes = ["all", "tabular", "text", "image", "audio", "analysis", "package"];
const statuses = ["All statuses", "Validated", "Approved", "Requires review", "Transcribed", "Draft"];

export function DataLibrary() {
  const { researchFiles, uploadedFiles } = useResearchData();
  const [query, setQuery] = useState("");
  const [type, setType] = useState("all");
  const [status, setStatus] = useState("All statuses");

  const files = useMemo(
    () =>
      researchFiles.filter((file) => {
        const matchesQuery =
          !query ||
          [file.name, file.searchableText, ...Object.values(file.extractedMetadata)]
            .join(" ")
            .toLowerCase()
            .includes(query.toLowerCase());
        return (
          matchesQuery &&
          (type === "all" || file.type === type) &&
          (status === "All statuses" || file.status === status)
        );
      }),
    [query, type, status, researchFiles],
  );

  return (
    <div className="library-page">
      <div className="page-heading page-heading--row">
        <div>
          <span className="eyebrow">Multi-format research knowledge</span>
          <h1>Data library</h1>
          <p>Browse files through their scientific context—not their folder location.</p>
        </div>
        <div className="library-summary">
          <Database size={20} />
          <div>
            <strong>{researchFiles.length} registered files</strong>
            <span>6 data types · {uploadedFiles.length} locally uploaded</span>
          </div>
        </div>
      </div>

      <div className="library-toolbar">
        <SearchBar
          value={query}
          onChange={setQuery}
          compact
          placeholder="Search files, extracted text, or metadata…"
        />
        <select value={status} onChange={(event) => setStatus(event.target.value)}>
          {statuses.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
        <button className="btn btn-secondary btn-square" aria-label="More filters">
          <SlidersHorizontal size={18} />
        </button>
        <div className="view-toggle">
          <button className="active" aria-label="Grid view"><Grid2X2 size={17} /></button>
          <button aria-label="List view"><List size={17} /></button>
        </div>
      </div>

      <div className="type-tabs">
        {fileTypes.map((item) => (
          <button key={item} className={type === item ? "active" : ""} onClick={() => setType(item)}>
            {item === "all" ? "All formats" : item.charAt(0).toUpperCase() + item.slice(1)}
            <span>
              {item === "all"
                ? researchFiles.length
                : researchFiles.filter((file) => file.type === item).length}
            </span>
          </button>
        ))}
      </div>

      <div className="library-result-summary">
        <strong>{files.length} files</strong>
        <span>Sorted by most recently updated</span>
      </div>

      {files.length ? (
        <div className="library-grid">
          {files.map((file) => (
            <FileCard key={file.id} file={file} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <Database size={30} />
          <h3>No files match these filters</h3>
          <button
            className="btn btn-secondary"
            onClick={() => {
              setQuery("");
              setType("all");
              setStatus("All statuses");
            }}
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
