import { Search, SlidersHorizontal, X } from "lucide-react";
import type { FormEvent } from "react";

export function SearchBar({
  value,
  onChange,
  onSubmit,
  placeholder = "Search experiments, datasets, methods, files, or research notes…",
  compact = false,
  showFilterButton = false,
}: {
  value: string;
  onChange: (value: string) => void;
  onSubmit?: () => void;
  placeholder?: string;
  compact?: boolean;
  showFilterButton?: boolean;
}) {
  const submit = (event: FormEvent) => {
    event.preventDefault();
    onSubmit?.();
  };

  return (
    <form className={`search-bar ${compact ? "search-bar--compact" : ""}`} onSubmit={submit}>
      <Search className="search-bar__icon" size={20} />
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-label="Search knowledge hub"
      />
      {value && (
        <button type="button" className="search-bar__clear" onClick={() => onChange("")}>
          <X size={17} />
        </button>
      )}
      {showFilterButton && (
        <button type="button" className="search-bar__filter" aria-label="Show filters">
          <SlidersHorizontal size={18} />
        </button>
      )}
      <button type="submit" className="btn btn-primary search-bar__submit">
        Search
      </button>
    </form>
  );
}
