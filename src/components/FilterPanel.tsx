import { RotateCcw } from "lucide-react";
import type { SearchFilters } from "../types";

type OptionGroup = {
  key: keyof SearchFilters;
  label: string;
  options: string[];
};

const groups: OptionGroup[] = [
  {
    key: "project",
    label: "Project",
    options: ["ALK-402 Stability Study", "ALK-402 Pilot Formulation", "ALK-398 Process Robustness"],
  },
  {
    key: "team",
    label: "Team",
    options: ["Formulation R&D", "Analytical R&D", "Process Development", "Quality Analytics"],
  },
  { key: "method", label: "Method", options: ["ELISA", "HPLC", "Microscopy", "Image analysis"] },
  {
    key: "material",
    label: "Material",
    options: ["Birch allergen extract", "Grass allergen extract"],
  },
  {
    key: "sampleType",
    label: "Sample type",
    options: ["Pilot batch", "Wet-lab reference", "Development sample", "Method development"],
  },
  { key: "status", label: "Experiment status", options: ["Completed", "In progress", "Draft", "Archived"] },
  {
    key: "trustLevel",
    label: "Trust level",
    options: ["Validated", "Approved", "Requires review", "Exploratory"],
  },
  {
    key: "dataType",
    label: "Data type",
    options: ["tabular", "text", "image", "audio", "analysis", "package"],
  },
];

export function FilterPanel({
  filters,
  onChange,
  onReset,
}: {
  filters: SearchFilters;
  onChange: (filters: SearchFilters) => void;
  onReset: () => void;
}) {
  const toggle = (key: keyof SearchFilters, value: string) => {
    const selected = filters[key];
    onChange({
      ...filters,
      [key]: selected.includes(value)
        ? selected.filter((item) => item !== value)
        : [...selected, value],
    });
  };

  const activeCount = Object.values(filters).flat().length;

  return (
    <aside className="filter-panel">
      <div className="filter-panel__header">
        <div>
          <h3>Filters</h3>
          <span>{activeCount} active</span>
        </div>
        <button onClick={onReset} className="text-button">
          <RotateCcw size={14} /> Reset
        </button>
      </div>
      {groups.map((group) => (
        <details key={group.key} open className="filter-group">
          <summary>{group.label}</summary>
          <div className="filter-options">
            {group.options.map((option) => (
              <label key={option}>
                <input
                  type="checkbox"
                  checked={filters[group.key].includes(option)}
                  onChange={() => toggle(group.key, option)}
                />
                <span>{option.charAt(0).toUpperCase() + option.slice(1)}</span>
              </label>
            ))}
          </div>
        </details>
      ))}
    </aside>
  );
}
