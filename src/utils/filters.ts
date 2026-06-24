import type { Experiment, ResearchFile, SearchFilters } from "../types";

export const emptyFilters: SearchFilters = {
  project: [],
  team: [],
  method: [],
  material: [],
  sampleType: [],
  status: [],
  trustLevel: [],
  dataType: [],
};

const includesOrEmpty = (selected: string[], value: string) =>
  selected.length === 0 || selected.includes(value);

export function filterExperiment(experiment: Experiment, filters: SearchFilters) {
  return (
    includesOrEmpty(filters.project, experiment.project) &&
    includesOrEmpty(filters.team, experiment.team) &&
    (filters.method.length === 0 ||
      filters.method.some((method) => experiment.method.includes(method))) &&
    includesOrEmpty(filters.material, experiment.material) &&
    includesOrEmpty(filters.sampleType, experiment.sampleType) &&
    includesOrEmpty(filters.status, experiment.status) &&
    includesOrEmpty(filters.trustLevel, experiment.trustLevel)
  );
}

export function filterFile(file: ResearchFile, filters: SearchFilters) {
  const method = file.extractedMetadata.Method;
  const material = file.extractedMetadata.Material;
  const sampleType = file.extractedMetadata["Sample type"];
  const trustMatches =
    filters.trustLevel.length === 0 ||
    filters.trustLevel.includes(file.status) ||
    (file.status === "Transcribed" && filters.trustLevel.includes("Approved"));
  return (
    (filters.team.length === 0 || filters.team.includes(file.team)) &&
    (filters.method.length === 0 || (!!method && filters.method.includes(method))) &&
    (filters.material.length === 0 || (!!material && filters.material.includes(material))) &&
    (filters.sampleType.length === 0 ||
      (!!sampleType && filters.sampleType.includes(sampleType)) ||
      file.searchableText.toLowerCase().includes("wet-lab reference")) &&
    (filters.dataType.length === 0 || filters.dataType.includes(file.type)) &&
    trustMatches
  );
}
