import {
  Archive,
  BarChart3,
  ChevronRight,
  FileText,
  Maximize2,
  Pause,
  Play,
  Search,
  SkipBack,
  SkipForward,
  Table2,
  Volume2,
} from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import type { ResearchFile } from "../types";
import { DataTypeIcon } from "./DataTypeIcon";
import { MetadataBadge } from "./MetadataBadge";

function TablePreview({ file }: { file: ResearchFile }) {
  const navigate = useNavigate();
  const rows = file.preview?.tableRows ?? [];
  const columns = rows.length ? Object.keys(rows[0]) : [];

  return (
    <div className="preview-stack">
      <div className="preview-toolbar">
        <div>
          <Table2 size={17} />
          Sheet 1
          <span>{rows.length || 124} rows × {columns.length || 8} columns</span>
        </div>
        <button
          className="btn btn-secondary btn-sm"
          onClick={() => navigate(`/compare?dataset=${file.id}`)}
        >
          <BarChart3 size={15} /> Use in comparison
        </button>
      </div>
      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>#</th>
              {columns.map((column) => (
                <th key={column}>{column}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, index) => (
              <tr key={index}>
                <td>{index + 1}</td>
                {columns.map((column) => (
                  <td key={column}>{row[column]}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {file.id === "FILE-014" && (
        <div className="warning-note">
          Metadata check: Storage condition is not yet confirmed for the active day 14 result.
        </div>
      )}
    </div>
  );
}

function ImagePreview({ file }: { file: ResearchFile }) {
  return (
    <div className="image-preview">
      <div className="image-preview__toolbar">
        <span>Microscopy image preview</span>
        <button className="icon-button" aria-label="Expand image">
          <Maximize2 size={17} />
        </button>
      </div>
      <div className="microscopy-canvas">
        <span className="cell cell--1" />
        <span className="cell cell--2" />
        <span className="cell cell--3" />
        <span className="cell cell--4" />
        <span className="cell cell--5" />
        <div className="annotation annotation--1">
          <i />
          <span>Possible aggregate</span>
        </div>
        <div className="annotation annotation--2">
          <i />
          <span>ROI 02</span>
        </div>
        <div className="scale-bar">50 μm</div>
      </div>
      <div className="image-preview__caption">
        <strong>Day 30 · Birch allergen extract · Pilot batch</strong>
        <p>{file.preview?.imageDescription}</p>
      </div>
    </div>
  );
}

function AudioPreview({ file }: { file: ResearchFile }) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="audio-preview">
      <div className="audio-player">
        <button aria-label="Back 10 seconds">
          <SkipBack size={17} />
        </button>
        <button className="audio-player__play" onClick={() => setPlaying(!playing)} aria-label="Play">
          {playing ? <Pause size={20} /> : <Play size={20} fill="currentColor" />}
        </button>
        <button aria-label="Forward 10 seconds">
          <SkipForward size={17} />
        </button>
        <div className="waveform" aria-hidden="true">
          {Array.from({ length: 42 }).map((_, index) => (
            <i key={index} style={{ height: `${8 + ((index * 13) % 25)}px` }} />
          ))}
        </div>
        <span>03:42 / 18:06</span>
        <Volume2 size={17} />
      </div>
      <div className="transcript-panel">
        <div className="transcript-panel__header">
          <div>
            <strong>Transcript</strong>
            <span>Speaker identified · 94% confidence</span>
          </div>
          <button className="btn btn-secondary btn-sm">
            <Search size={15} /> Search transcript
          </button>
        </div>
        <div className="transcript-line">
          <span>08:14</span>
          <div>
            <strong>Mikkel Sørensen</strong>
            <p>{file.preview?.transcript}</p>
          </div>
        </div>
        <div className="transcript-line transcript-line--muted">
          <span>08:42</span>
          <div>
            <strong>Anna Lind</strong>
            <p>Let’s place the ELISA curve next to the chromatographic result before the next gate review.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function DocumentPreview({ file }: { file: ResearchFile }) {
  return (
    <div className="document-preview">
      <div className="document-preview__page">
        <div className="document-logo">ALK · METHOD PROTOCOL</div>
        <span className="document-kicker">Controlled research document</span>
        <h2>{file.name.replace(/\.[^.]+$/, "").replace(/_/g, " ")}</h2>
        <div className="document-meta-line">
          Version {file.extractedMetadata.Version ?? "1.0"} · {file.date} · {file.status}
        </div>
        <h4>1. Purpose and scope</h4>
        <p>
          This protocol describes the ELISA procedure used to measure protein concentration in
          birch allergen stability studies. It includes sample preparation, dilution steps, plate
          setup, and result interpretation.
        </p>
        <h4>2. Sample preparation</h4>
        <p>
          Equilibrate samples to room temperature, mix using the approved low-shear procedure,
          and prepare the validated dilution series before transfer to the assay plate.
        </p>
        <div className="document-callout">
          <strong>Critical control</strong>
          Reference material and pilot samples must be assessed on the same plate when results
          will be used for direct comparison.
        </div>
      </div>
    </div>
  );
}

function PackagePreview({ file }: { file: ResearchFile }) {
  return (
    <div className="package-preview">
      <Archive size={38} />
      <h3>Experiment package contents</h3>
      <p>{file.preview?.summary}</p>
      {["Raw chromatograms (8)", "Instrument logs (4)", "Processing exports (5)", "README.txt"].map(
        (item) => (
          <div className="package-row" key={item}>
            <FileText size={16} />
            <span>{item}</span>
            <ChevronRight size={15} />
          </div>
        ),
      )}
    </div>
  );
}

export function FilePreview({ file }: { file: ResearchFile }) {
  return (
    <div className="file-preview">
      <div className="file-preview__summary">
        <DataTypeIcon type={file.type} size={24} />
        <div>
          <span className="eyebrow">Extracted content</span>
          <p>{file.preview?.summary}</p>
          <div className="chip-row">
            {Object.entries(file.extractedMetadata)
              .slice(0, 4)
              .map(([key, value]) => (
                <MetadataBadge key={key}>
                  {key}: {value}
                </MetadataBadge>
              ))}
          </div>
        </div>
      </div>
      {file.type === "tabular" && <TablePreview file={file} />}
      {file.type === "image" && <ImagePreview file={file} />}
      {file.type === "audio" && <AudioPreview file={file} />}
      {file.type === "text" && <DocumentPreview file={file} />}
      {file.type === "package" && <PackagePreview file={file} />}
      {file.type === "analysis" && (
        <div className="analysis-preview">
          <BarChart3 size={36} />
          <h3>Reproducible analysis notebook</h3>
          <p>{file.preview?.summary}</p>
          <div className="code-block">
            <span>analysis.run_comparison(</span>
            <span>&nbsp;&nbsp;active_batch="Pilot 03",</span>
            <span>&nbsp;&nbsp;reference="WetLab 2024"</span>
            <span>)</span>
          </div>
        </div>
      )}
    </div>
  );
}
