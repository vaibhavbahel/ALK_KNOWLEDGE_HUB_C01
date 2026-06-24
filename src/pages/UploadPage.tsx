import {
  CheckCircle2,
  FileSpreadsheet,
  FileUp,
  Info,
  LoaderCircle,
  ScanSearch,
  Sparkles,
  UploadCloud,
  X,
} from "lucide-react";
import {
  useRef,
  useState,
  type ChangeEvent,
  type DragEvent,
} from "react";
import { useNavigate } from "react-router-dom";
import { useToast } from "../components/Toast";
import { useResearchData } from "../context/ResearchDataContext";
import { experiments } from "../data/experiments";
import type { FileStatus, ParsedSpreadsheet, ResearchFile } from "../types";
import { parseSpreadsheet } from "../utils/spreadsheet";

const initialForm = {
  title: "",
  linkedExperimentId: "",
  project: "",
  team: "",
  method: "",
  material: "",
  sampleType: "",
  status: "Requires review",
  dataType: "Tabular dataset",
};

type FormKey = keyof typeof initialForm;

const metadataFields: { key: FormKey; label: string; options: string[] }[] = [
  {
    key: "team",
    label: "Team",
    options: ["", "Formulation R&D", "Analytical R&D", "Process Development", "Quality Analytics"],
  },
  { key: "method", label: "Method", options: ["", "ELISA", "HPLC", "Microscopy", "Other"] },
  {
    key: "material",
    label: "Material",
    options: ["", "Birch allergen extract", "Grass allergen extract", "Other"],
  },
  {
    key: "sampleType",
    label: "Sample type",
    options: ["", "Pilot batch", "Wet-lab reference", "Development sample", "Other"],
  },
  {
    key: "status",
    label: "Validation status",
    options: ["Validated", "Approved", "Requires review", "Draft"],
  },
];

function inferMethod(fileName: string) {
  if (/elisa/i.test(fileName)) return "ELISA";
  if (/hplc|chromat/i.test(fileName)) return "HPLC";
  return "";
}

export function UploadPage() {
  const [parsed, setParsed] = useState<ParsedSpreadsheet | null>(null);
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [isParsing, setIsParsing] = useState(false);
  const [parseError, setParseError] = useState("");
  const [registeredFile, setRegisteredFile] = useState<ResearchFile | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { addResearchFile } = useResearchData();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const selectExperiment = (experimentId: string) => {
    const experiment = experiments.find((item) => item.id === experimentId);
    setForm((current) => ({
      ...current,
      linkedExperimentId: experimentId,
      project: experiment?.project ?? "",
      team: experiment?.team ?? current.team,
      method: current.method || experiment?.method[0] || "",
      material: experiment?.material ?? current.material,
      sampleType: experiment?.sampleType ?? current.sampleType,
    }));
  };

  const processFile = async (file?: File) => {
    if (!file) return;
    setIsParsing(true);
    setParseError("");
    setRegisteredFile(null);
    try {
      const result = await parseSpreadsheet(file);
      const inferredMethod = inferMethod(file.name);
      setParsed(result);
      setForm((current) => ({
        ...current,
        title: file.name.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " "),
        method: inferredMethod || current.method,
        material: /birch/i.test(file.name) ? "Birch allergen extract" : current.material,
        sampleType: /reference/i.test(file.name)
          ? "Wet-lab reference"
          : /pilot|batch/i.test(file.name)
            ? "Pilot batch"
            : current.sampleType,
      }));
    } catch (error) {
      setParsed(null);
      setParseError(error instanceof Error ? error.message : "The spreadsheet could not be read.");
    } finally {
      setIsParsing(false);
    }
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    void processFile(event.target.files?.[0]);
    event.target.value = "";
  };

  const handleDrop = (event: DragEvent<HTMLButtonElement>) => {
    event.preventDefault();
    void processFile(event.dataTransfer.files?.[0]);
  };

  const clearFile = () => {
    setParsed(null);
    setParseError("");
    setRegisteredFile(null);
    setForm(initialForm);
  };

  const confirm = () => {
    setSubmitted(true);
    if (!parsed || Object.values(form).some((value) => !value)) return;

    const id = `FILE-UPL-${Date.now()}`;
    const file: ResearchFile = {
      id,
      name: parsed.fileName,
      type: "tabular",
      format: parsed.format,
      linkedExperimentId: form.linkedExperimentId,
      team: form.team,
      owner: form.team,
      date: new Date().toISOString().slice(0, 10),
      status: form.status as FileStatus,
      searchableText: [
        form.title,
        form.project,
        form.team,
        form.method,
        form.material,
        form.sampleType,
        parsed.columns.join(" "),
        ...parsed.rows.slice(0, 20).flatMap((row) => Object.values(row).map(String)),
      ].join(" "),
      extractedMetadata: {
        Project: form.project,
        Method: form.method,
        Material: form.material,
        "Sample type": form.sampleType,
        Worksheet: parsed.sheetName,
        Rows: String(parsed.rowCount),
        Columns: String(parsed.columnCount),
        Source: "Local prototype upload",
      },
      preview: {
        summary: `${form.title}. Imported from ${parsed.fileName} with ${parsed.rowCount} rows and ${parsed.columnCount} columns.`,
        tableRows: parsed.rows,
      },
      uploadedAt: new Date().toISOString(),
    };

    addResearchFile(file);
    setRegisteredFile(file);
    setSubmitted(false);
    showToast("Dataset added to the library and linked experiment.");
  };

  const missingFile = submitted && !parsed;

  return (
    <div className="upload-page">
      <div className="page-heading">
        <div>
          <span className="eyebrow">Shared metadata registration</span>
          <h1>Upload research dataset</h1>
          <p>Import an Excel data sheet, preview its contents, and link it to an experiment.</p>
        </div>
      </div>

      <div className="upload-steps">
        <div className="active"><span>1</span><strong>Add dataset</strong></div>
        <i />
        <div className={parsed ? "active" : ""}><span>2</span><strong>Review metadata</strong></div>
        <i />
        <div className={registeredFile ? "active" : ""}><span>3</span><strong>Register knowledge</strong></div>
      </div>

      <div className="upload-layout">
        <div>
          <input
            ref={fileInputRef}
            className="visually-hidden"
            type="file"
            accept=".xlsx,.csv,.tsv"
            onChange={handleFileChange}
          />

          {!parsed ? (
            <button
              className={`dropzone ${parseError ? "dropzone--error" : ""}`}
              onClick={() => fileInputRef.current?.click()}
              onDragOver={(event) => event.preventDefault()}
              onDrop={handleDrop}
              type="button"
            >
              <span className="dropzone__icon">
                {isParsing ? <LoaderCircle className="spin" size={30} /> : <UploadCloud size={30} />}
              </span>
              <h2>{isParsing ? "Reading spreadsheet…" : "Drop an Excel data sheet here"}</h2>
              <p>or click to select a file from your computer</p>
              <span className="btn btn-primary"><FileUp size={16} /> Select dataset</span>
              <small>Supported: XLSX, CSV, and TSV · Maximum 10 MB · First 500 rows stored locally</small>
              {parseError && <strong className="dropzone__error">{parseError}</strong>}
            </button>
          ) : (
            <section className="detected-file-card">
              <div className="detected-file-card__header">
                <span className="detected-file-icon"><FileSpreadsheet size={24} /></span>
                <div>
                  <span className="eyebrow">Spreadsheet detected</span>
                  <h3>{parsed.fileName}</h3>
                  <p>
                    {parsed.format.toUpperCase()} · {parsed.sheetName} · {parsed.rowCount} rows ·{" "}
                    {parsed.columnCount} columns
                  </p>
                </div>
                <button className="icon-button" onClick={clearFile} aria-label="Remove file">
                  <X size={18} />
                </button>
              </div>
              <div className="detection-success">
                <CheckCircle2 size={17} />
                Dataset parsed locally. No file contents were sent to a server.
              </div>
              <div className="spreadsheet-detection-preview">
                <div className="suggestion-title"><Sparkles size={16} /> Detected columns</div>
                <div className="detected-columns">
                  {parsed.columns.map((column) => <span key={column}>{column}</span>)}
                </div>
                <div className="table-wrap">
                  <table className="data-table">
                    <thead>
                      <tr>
                        {parsed.columns.slice(0, 6).map((column) => <th key={column}>{column}</th>)}
                      </tr>
                    </thead>
                    <tbody>
                      {parsed.rows.slice(0, 5).map((row, index) => (
                        <tr key={index}>
                          {parsed.columns.slice(0, 6).map((column) => (
                            <td key={column}>{row[column]}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>
          )}

          {missingFile && <p className="upload-page-error">Select a spreadsheet before registering metadata.</p>}

          <section className="supported-formats">
            <div><ScanSearch size={20} /><strong>Comparison-ready datasets</strong></div>
            <p>
              Numeric spreadsheet columns are detected automatically and become available in the
              dataset comparison dashboard after registration.
            </p>
          </section>
        </div>

        <section className="metadata-form-card">
          <div className="metadata-form-card__header">
            <div>
              <span className="eyebrow">Standardized fields</span>
              <h2>Dataset metadata</h2>
            </div>
            <span className="required-label">9 required</span>
          </div>

          <div className="form-grid">
            <label className="full-width">
              <span>Dataset title *</span>
              <input
                value={form.title}
                onChange={(event) => setForm({ ...form, title: event.target.value })}
                placeholder="Enter a clear dataset title"
              />
              {submitted && !form.title && <small className="error-text">Dataset title is required.</small>}
            </label>

            <label className="full-width">
              <span>Relevant experiment *</span>
              <select
                value={form.linkedExperimentId}
                onChange={(event) => selectExperiment(event.target.value)}
              >
                <option value="">Select the experiment this dataset belongs to</option>
                {experiments.map((experiment) => (
                  <option key={experiment.id} value={experiment.id}>
                    {experiment.id} — {experiment.title}
                  </option>
                ))}
              </select>
              {submitted && !form.linkedExperimentId && (
                <small className="error-text">A linked experiment is required.</small>
              )}
            </label>

            <label className="full-width">
              <span>Project *</span>
              <input
                value={form.project}
                onChange={(event) => setForm({ ...form, project: event.target.value })}
                placeholder="Populated from the linked experiment"
              />
              {submitted && !form.project && <small className="error-text">Project is required.</small>}
            </label>

            {metadataFields.map(({ key, label, options }) => (
              <label key={key}>
                <span>{label} *</span>
                <select
                  value={form[key]}
                  onChange={(event) => setForm({ ...form, [key]: event.target.value })}
                >
                  {options.map((option) => (
                    <option key={option} value={option}>
                      {option || `Select ${label.toLowerCase()}`}
                    </option>
                  ))}
                </select>
                {submitted && !form[key] && <small className="error-text">{label} is required.</small>}
              </label>
            ))}

            <label>
              <span>Data type *</span>
              <input value={form.dataType} readOnly />
            </label>
          </div>

          <div className="form-info">
            <Info size={16} />
            The selected experiment provides the project context. The uploaded dataset will appear
            in both the data library and that experiment’s linked files.
          </div>
          <button className="btn btn-primary btn-block" onClick={confirm}>
            <CheckCircle2 size={17} /> Add dataset to Knowledge Hub
          </button>

          {registeredFile && (
            <div className="registration-success">
              <CheckCircle2 size={20} />
              <div>
                <strong>Dataset registered</strong>
                <span>It is now available in the library, experiment record, and comparison dashboard.</span>
              </div>
              <div>
                <button className="text-button" onClick={() => navigate(`/file/${registeredFile.id}`)}>
                  Open dataset
                </button>
                <button className="text-button" onClick={() => navigate("/compare")}>
                  Compare now
                </button>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
