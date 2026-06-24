import {
  ArrowDownRight,
  ArrowUpRight,
  Beaker,
  CheckCircle2,
  Download,
  FileSpreadsheet,
  FlaskConical,
  GitCompareArrows,
  Lightbulb,
  Rows3,
  SlidersHorizontal,
} from "lucide-react";
import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { ChartCard } from "../components/ChartCard";
import { SummaryMetricCard } from "../components/SummaryMetricCard";
import { useToast } from "../components/Toast";
import { useResearchData } from "../context/ResearchDataContext";
import { experiments } from "../data/experiments";
import type { ResearchFile } from "../types";
import {
  getDatasetColumns,
  getDatasetPoints,
  getDefaultColumns,
  mergeDatasetPoints,
} from "../utils/datasets";

const chartTooltipStyle = {
  borderRadius: "10px",
  border: "1px solid #dce7ec",
  boxShadow: "0 8px 30px rgba(16,42,67,.12)",
  fontSize: "12px",
};

function datasetLabel(file: ResearchFile) {
  return file.name.replace(/\.[^.]+$/, "").replace(/_/g, " ");
}

function DatasetSelector({
  role,
  file,
  datasets,
  selectedId,
  xColumn,
  yColumn,
  onDatasetChange,
  onXColumnChange,
  onYColumnChange,
  tone,
}: {
  role: string;
  file: ResearchFile;
  datasets: ResearchFile[];
  selectedId: string;
  xColumn: string;
  yColumn: string;
  onDatasetChange: (id: string) => void;
  onXColumnChange: (column: string) => void;
  onYColumnChange: (column: string) => void;
  tone: "active" | "reference";
}) {
  const experiment = experiments.find((item) => item.id === file.linkedExperimentId);
  const columns = getDatasetColumns(file);
  const numericColumns = columns.filter((column) => column.numericCount > 0);

  return (
    <div className="dataset-selection dataset-selection--configurable">
      <span className={`dataset-selection__icon dataset-selection__icon--${tone}`}>
        <FileSpreadsheet size={20} />
      </span>
      <div className="dataset-selection__content">
        <small>{role}</small>
        <select value={selectedId} onChange={(event) => onDatasetChange(event.target.value)}>
          {datasets.map((dataset) => (
            <option key={dataset.id} value={dataset.id}>
              {datasetLabel(dataset)}
            </option>
          ))}
        </select>
        <span>
          {file.extractedMetadata.Method ?? "Method not specified"} ·{" "}
          {experiment?.id ?? file.linkedExperimentId}
          {file.uploadedAt ? " · Uploaded" : ""}
        </span>
      </div>
      <div className="dataset-column-selectors">
        <label>
          <span>X axis</span>
          <select value={xColumn} onChange={(event) => onXColumnChange(event.target.value)}>
            {columns.map((column) => <option key={column.name}>{column.name}</option>)}
          </select>
        </label>
        <label>
          <span>Value</span>
          <select value={yColumn} onChange={(event) => onYColumnChange(event.target.value)}>
            {numericColumns.map((column) => <option key={column.name}>{column.name}</option>)}
          </select>
        </label>
      </div>
    </div>
  );
}

export function CompareDashboard() {
  const { showToast } = useToast();
  const { researchFiles } = useResearchData();
  const [searchParams] = useSearchParams();

  const datasets = useMemo(
    () =>
      researchFiles.filter(
        (file) =>
          file.type === "tabular" &&
          (file.preview?.tableRows?.length ?? 0) > 0 &&
          getDatasetColumns(file).length >= 2 &&
          getDatasetColumns(file).some((column) => column.numericCount > 0),
      ),
    [researchFiles],
  );

  const requestedId = searchParams.get("dataset");
  const initialFirst =
    datasets.find((file) => file.id === requestedId) ??
    datasets.find((file) => file.id === "FILE-014") ??
    datasets[0];
  const initialSecond =
    datasets.find((file) => file.id === "FILE-006" && file.id !== initialFirst?.id) ??
    datasets.find((file) => file.id !== initialFirst?.id) ??
    initialFirst;

  const [firstId, setFirstId] = useState(initialFirst?.id ?? "");
  const [secondId, setSecondId] = useState(initialSecond?.id ?? "");
  const firstFile = datasets.find((file) => file.id === firstId) ?? datasets[0];
  const secondFile = datasets.find((file) => file.id === secondId) ?? datasets[1] ?? datasets[0];

  const firstDefaults = firstFile ? getDefaultColumns(firstFile) : { x: "", y: "" };
  const secondDefaults = secondFile ? getDefaultColumns(secondFile) : { x: "", y: "" };
  const [firstX, setFirstX] = useState(firstDefaults.x);
  const [firstY, setFirstY] = useState(firstDefaults.y);
  const [secondX, setSecondX] = useState(secondDefaults.x);
  const [secondY, setSecondY] = useState(secondDefaults.y);

  const changeFirstDataset = (id: string) => {
    const file = datasets.find((item) => item.id === id);
    if (!file) return;
    const defaults = getDefaultColumns(file);
    setFirstId(id);
    setFirstX(defaults.x);
    setFirstY(defaults.y);
  };

  const changeSecondDataset = (id: string) => {
    const file = datasets.find((item) => item.id === id);
    if (!file) return;
    const defaults = getDefaultColumns(file);
    setSecondId(id);
    setSecondX(defaults.x);
    setSecondY(defaults.y);
  };

  if (!firstFile || !secondFile) {
    return (
      <div className="empty-state standalone-empty">
        <FileSpreadsheet size={34} />
        <h2>No comparison-ready datasets</h2>
        <p>Upload a spreadsheet with at least two numeric columns to start a comparison.</p>
      </div>
    );
  }

  const firstPoints = getDatasetPoints(firstFile, firstX, firstY);
  const secondPoints = getDatasetPoints(secondFile, secondX, secondY);
  const chartData = mergeDatasetPoints(firstPoints, secondPoints, "first", "second");
  const matchedPoints = chartData.filter(
    (point) => point.first !== undefined && point.second !== undefined,
  ).length;
  const firstLastPoint = firstPoints[firstPoints.length - 1];
  const secondLastPoint = secondPoints[secondPoints.length - 1];
  const firstFinal = firstLastPoint?.y ?? 0;
  const secondFinal = secondLastPoint?.y ?? 0;
  const firstScatterPoints = firstPoints.map((point, index) => ({
    x: typeof point.x === "number" ? point.x : index + 1,
    y: point.y,
  }));
  const secondScatterPoints = secondPoints.map((point, index) => ({
    x: typeof point.x === "number" ? point.x : index + 1,
    y: point.y,
  }));
  const difference = firstFinal - secondFinal;
  const differenceText = `${difference > 0 ? "+" : ""}${difference.toFixed(1)}`;
  const firstName = datasetLabel(firstFile);
  const secondName = datasetLabel(secondFile);

  return (
    <div className="compare-page">
      <div className="page-heading page-heading--row">
        <div>
          <span className="eyebrow">Cross-study analysis</span>
          <h1>Dataset comparison</h1>
          <p>{firstName} vs {secondName}</p>
        </div>
        <div className="page-actions">
          <button className="btn btn-secondary">
            <SlidersHorizontal size={16} /> Configure
          </button>
          <button
            className="btn btn-primary"
            onClick={() => showToast("Comparison report exported for review.")}
          >
            <Download size={16} /> Export report
          </button>
        </div>
      </div>

      <section className="available-datasets-bar">
        <div>
          <Rows3 size={18} />
          <span>
            <strong>{datasets.length} datasets available</strong>
            Select two datasets and choose the columns to compare.
          </span>
        </div>
        <span>Uploaded spreadsheets appear here automatically</span>
      </section>

      <section className="comparison-selector">
        <DatasetSelector
          role="Dataset A"
          file={firstFile}
          datasets={datasets}
          selectedId={firstId}
          xColumn={firstX}
          yColumn={firstY}
          onDatasetChange={changeFirstDataset}
          onXColumnChange={setFirstX}
          onYColumnChange={setFirstY}
          tone="active"
        />
        <button
          className="comparison-swap"
          onClick={() => {
            const nextFirstId = secondId;
            const nextSecondId = firstId;
            const nextFirstX = secondX;
            const nextFirstY = secondY;
            setFirstId(nextFirstId);
            setSecondId(nextSecondId);
            setFirstX(nextFirstX);
            setFirstY(nextFirstY);
            setSecondX(firstX);
            setSecondY(firstY);
          }}
          aria-label="Swap datasets"
        >
          <GitCompareArrows size={20} />
        </button>
        <DatasetSelector
          role="Dataset B"
          file={secondFile}
          datasets={datasets}
          selectedId={secondId}
          xColumn={secondX}
          yColumn={secondY}
          onDatasetChange={changeSecondDataset}
          onXColumnChange={setSecondX}
          onYColumnChange={setSecondY}
          tone="reference"
        />
      </section>

      <div className="metrics-grid">
        <SummaryMetricCard
          label={`${firstY} — final value`}
          value={firstFinal.toFixed(1)}
          note={String(firstLastPoint?.x ?? "No value")}
          icon={FlaskConical}
          tone="blue"
        />
        <SummaryMetricCard
          label={`${secondY} — final value`}
          value={secondFinal.toFixed(1)}
          note={String(secondLastPoint?.x ?? "No value")}
          icon={Beaker}
          tone="green"
        />
        <SummaryMetricCard
          label="Final difference"
          value={differenceText}
          note={`${firstName} minus ${secondName}`}
          icon={difference >= 0 ? ArrowUpRight : ArrowDownRight}
          tone={difference >= 0 ? "green" : "red"}
        />
        <SummaryMetricCard
          label="Matched points"
          value={String(matchedPoints)}
          note={`${firstPoints.length + secondPoints.length} total observations`}
          icon={GitCompareArrows}
          tone="amber"
        />
      </div>

      <div className="chart-grid">
        <ChartCard
          title={`${firstY} compared with ${secondY}`}
          subtitle={`${firstX} / ${secondX} aligned by displayed values`}
          className="chart-card--wide"
        >
          <ResponsiveContainer width="100%" height={330}>
            <LineChart data={chartData} margin={{ top: 12, right: 16, bottom: 4, left: -10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e7eef2" vertical={false} />
              <XAxis dataKey="x" tick={{ fill: "#607d8b", fontSize: 12 }} />
              <YAxis domain={["auto", "auto"]} tick={{ fill: "#607d8b", fontSize: 12 }} />
              <Tooltip contentStyle={chartTooltipStyle} />
              <Legend iconType="circle" wrapperStyle={{ fontSize: "12px", paddingTop: "16px" }} />
              <Line
                type="monotone"
                dataKey="first"
                name={firstName}
                stroke="#2374e1"
                strokeWidth={3}
                connectNulls
                dot={{ r: 5, fill: "#2374e1", strokeWidth: 3, stroke: "#fff" }}
              />
              <Line
                type="monotone"
                dataKey="second"
                name={secondName}
                stroke="#0d9488"
                strokeWidth={3}
                connectNulls
                dot={{ r: 5, fill: "#0d9488", strokeWidth: 3, stroke: "#fff" }}
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Final value comparison" subtitle="Last available observation">
          <ResponsiveContainer width="100%" height={330}>
            <BarChart
              data={[
                { name: "Dataset A", value: firstFinal },
                { name: "Dataset B", value: secondFinal },
              ]}
              margin={{ top: 18, right: 8, bottom: 4, left: -16 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#e7eef2" vertical={false} />
              <XAxis dataKey="name" tick={{ fill: "#607d8b", fontSize: 12 }} />
              <YAxis domain={["auto", "auto"]} tick={{ fill: "#607d8b", fontSize: 12 }} />
              <Tooltip contentStyle={chartTooltipStyle} />
              <Bar dataKey="value" radius={[7, 7, 0, 0]} fill="#2374e1" />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Observed values" subtitle="All numeric points from both selected datasets">
          <ResponsiveContainer width="100%" height={300}>
            <ScatterChart margin={{ top: 12, right: 20, bottom: 10, left: -5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e7eef2" />
              <XAxis dataKey="x" name="X" tick={{ fill: "#607d8b", fontSize: 12 }} />
              <YAxis dataKey="y" name="Value" tick={{ fill: "#607d8b", fontSize: 12 }} />
              <Tooltip contentStyle={chartTooltipStyle} cursor={{ strokeDasharray: "3 3" }} />
              <Legend iconType="circle" wrapperStyle={{ fontSize: "12px" }} />
              <Scatter name={firstName} data={firstScatterPoints} fill="#2374e1" />
              <Scatter name={secondName} data={secondScatterPoints} fill="#0d9488" />
            </ScatterChart>
          </ResponsiveContainer>
        </ChartCard>

        <section className="insight-panel">
          <div className="insight-panel__icon"><Lightbulb size={22} /></div>
          <div>
            <span className="eyebrow">Comparison summary</span>
            <h3>
              {Math.abs(difference).toFixed(1)} unit difference at the final observation
            </h3>
            <p>
              {firstName} finishes {difference >= 0 ? "above" : "below"} {secondName}. The chart
              aligns rows using the selected X-axis columns and compares the selected numeric value
              columns. Review unmatched points before using this comparison for a research decision.
            </p>
            <div className="insight-evidence">
              <strong>Selected evidence</strong>
              <span><CheckCircle2 size={11} /> {firstFile.id} · {firstFile.status}</span>
              <span><CheckCircle2 size={11} /> {secondFile.id} · {secondFile.status}</span>
              <span>{matchedPoints} directly matched X-axis values</span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
