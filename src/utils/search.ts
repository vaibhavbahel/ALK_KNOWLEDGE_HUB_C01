import type { Experiment, ResearchFile } from "../types";

const normalize = (value: string) => value.toLowerCase().trim();

function matchesTerms(haystack: string, query: string) {
  const terms = normalize(query).split(/\s+/).filter(Boolean);
  const matchedTerms = terms.filter((term) => haystack.includes(term)).length;
  return matchedTerms >= Math.max(1, Math.ceil(terms.length * 0.6));
}

export function matchesExperiment(experiment: Experiment, query: string) {
  if (!query.trim()) return true;
  const haystack = [
    experiment.title,
    experiment.summary,
    experiment.objective,
    experiment.project,
    experiment.team,
    experiment.material,
    experiment.sampleType,
    ...experiment.method,
  ]
    .join(" ")
    .toLowerCase();
  return matchesTerms(haystack, query);
}

export function matchesFile(file: ResearchFile, query: string) {
  if (!query.trim()) return true;
  const haystack = [
    file.name,
    file.searchableText,
    file.team,
    ...Object.entries(file.extractedMetadata).flat(),
  ]
    .join(" ")
    .toLowerCase();
  return matchesTerms(haystack, query);
}
