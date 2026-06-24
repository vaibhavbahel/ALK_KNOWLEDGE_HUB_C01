export type ExperimentStatus = "Completed" | "In progress" | "Draft" | "Archived";
export type TrustLevel = "Validated" | "Approved" | "Requires review" | "Exploratory";
export type FileType = "text" | "tabular" | "image" | "audio" | "package" | "analysis";
export type FileStatus =
  | "Validated"
  | "Approved"
  | "Requires review"
  | "Transcribed"
  | "Draft";

export type Comment = {
  author: string;
  team: string;
  date: string;
  text: string;
};

export type Experiment = {
  id: string;
  title: string;
  project: string;
  team: string;
  method: string[];
  material: string;
  sampleType: string;
  date: string;
  status: ExperimentStatus;
  trustLevel: TrustLevel;
  summary: string;
  objective: string;
  owner: string;
  linkedFileIds: string[];
  relatedExperimentIds: string[];
  comments: Comment[];
};

export type ResearchFile = {
  id: string;
  name: string;
  type: FileType;
  format: string;
  linkedExperimentId: string;
  team: string;
  owner: string;
  date: string;
  status: FileStatus;
  searchableText: string;
  extractedMetadata: Record<string, string>;
  preview?: {
    summary?: string;
    transcript?: string;
    tableRows?: Record<string, string | number>[];
    imageDescription?: string;
  };
  uploadedAt?: string;
};

export type ParsedSpreadsheet = {
  fileName: string;
  format: "xlsx" | "csv" | "tsv";
  sheetName: string;
  rows: Record<string, string | number>[];
  rowCount: number;
  columnCount: number;
  columns: string[];
};

export type ExperimentTemplate = {
  id: string;
  name: string;
  useCase: string;
  requiredMetadata: string[];
  supportedFileTypes: string[];
  accent: string;
};

export type SearchFilters = {
  project: string[];
  team: string[];
  method: string[];
  material: string[];
  sampleType: string[];
  status: string[];
  trustLevel: string[];
  dataType: string[];
};

export type ResearchGroupRole = "Group lead" | "Researcher" | "Analyst" | "Project coordinator";

export type ResearchGroupMember = {
  id: string;
  name: string;
  initials: string;
  email: string;
  role: ResearchGroupRole;
  team: string;
  title: string;
  specialties: string[];
  projectIds: string[];
  joinedAt: string;
  status: "Active" | "Away";
  isCurrentUser?: boolean;
};

export type SharedResearchProject = {
  id: string;
  code: string;
  name: string;
  description: string;
  status: "Active" | "Planning" | "Completed";
  leadMemberId: string;
  memberIds: string[];
  experimentIds: string[];
  updatedAt: string;
  nextMilestone: string;
};

export type ResearchGroup = {
  id: string;
  name: string;
  shortName: string;
  description: string;
  focus: string[];
  createdAt: string;
};
