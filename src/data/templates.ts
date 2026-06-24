import type { ExperimentTemplate } from "../types";

export const templates: ExperimentTemplate[] = [
  {
    id: "TPL-001",
    name: "Stability Study Template",
    useCase: "Plan and document accelerated or long-term material stability studies.",
    requiredMetadata: ["Material", "Storage condition", "Time points", "Assay method", "Reference batch"],
    supportedFileTypes: ["XLSX", "CSV", "PDF", "TIFF", "ZIP"],
    accent: "teal",
  },
  {
    id: "TPL-002",
    name: "ELISA Assay Template",
    useCase: "Standardize plate setup, sample metadata, controls, and result capture.",
    requiredMetadata: ["Material", "Plate ID", "Protocol version", "Dilution", "Analyst"],
    supportedFileTypes: ["XLSX", "CSV", "PDF"],
    accent: "blue",
  },
  {
    id: "TPL-003",
    name: "Pilot Batch Comparison Template",
    useCase: "Compare a current pilot batch with validated historical references.",
    requiredMetadata: ["Pilot batch", "Reference batch", "Methods", "Time points", "Acceptance range"],
    supportedFileTypes: ["XLSX", "CSV", "IPYNB", "PDF"],
    accent: "violet",
  },
  {
    id: "TPL-004",
    name: "Formulation Screening Template",
    useCase: "Capture formulation conditions, observations, and ranked candidates.",
    requiredMetadata: ["Material", "Buffer", "pH", "Concentration", "Decision"],
    supportedFileTypes: ["XLSX", "CSV", "JPG", "PDF"],
    accent: "amber",
  },
  {
    id: "TPL-005",
    name: "Microscopy Image Analysis Template",
    useCase: "Register image acquisition settings, annotations, and linked analyses.",
    requiredMetadata: ["Material", "Magnification", "Time point", "Stain", "Image owner"],
    supportedFileTypes: ["PNG", "JPG", "TIFF", "CSV"],
    accent: "rose",
  },
  {
    id: "TPL-006",
    name: "Research Interview / Meeting Notes",
    useCase: "Preserve decisions, observations, and tacit research knowledge.",
    requiredMetadata: ["Project", "Participants", "Meeting type", "Topics", "Follow-up owner"],
    supportedFileTypes: ["MP3", "WAV", "M4A", "DOCX", "MD"],
    accent: "cyan",
  },
];
