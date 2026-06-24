import type { ResearchFile } from "../types";

export type DatasetColumn = {
  name: string;
  numericCount: number;
};

export type DatasetPoint = {
  x: string | number;
  y: number;
};

export function toNumber(value: string | number | undefined) {
  if (typeof value === "number") return Number.isFinite(value) ? value : null;
  if (typeof value !== "string") return null;
  const normalized = value.trim().replace(/,/g, "").replace(/%$/, "");
  if (!normalized) return null;
  const number = Number(normalized);
  return Number.isFinite(number) ? number : null;
}

export function getDatasetColumns(file: ResearchFile): DatasetColumn[] {
  const rows = file.preview?.tableRows ?? [];
  const names = Array.from(new Set(rows.flatMap((row) => Object.keys(row))));
  return names.map((name) => ({
    name,
    numericCount: rows.filter((row) => toNumber(row[name]) !== null).length,
  }));
}

export function getDefaultColumns(file: ResearchFile) {
  const columns = getDatasetColumns(file);
  const numeric = columns.filter((column) => column.numericCount > 0);
  const y =
    numeric.find(
      (column) =>
        /stability|response|recovery|purity|protein|result|value|signal/i.test(column.name),
    ) ??
    numeric[numeric.length - 1];
  const x =
    columns.find(
      (column) =>
        column.name !== y?.name &&
        /day|time|week|cycle|concentration|dose|sample|date|point/i.test(column.name),
    ) ??
    columns.find((column) => column.name !== y?.name);
  return { x: x?.name ?? "", y: y?.name ?? "" };
}

export function getDatasetPoints(file: ResearchFile, xColumn: string, yColumn: string): DatasetPoint[] {
  return (file.preview?.tableRows ?? [])
    .map((row, index) => {
      const y = toNumber(row[yColumn]);
      const rawX = row[xColumn];
      const numericX = toNumber(rawX);
      return {
        x: numericX ?? String(rawX ?? index + 1),
        y,
      };
    })
    .filter((point): point is DatasetPoint => point.y !== null)
    .sort((left, right) => {
      const leftNumber = toNumber(left.x);
      const rightNumber = toNumber(right.x);
      if (leftNumber !== null && rightNumber !== null) return leftNumber - rightNumber;
      return String(left.x).localeCompare(String(right.x));
    });
}

export function mergeDatasetPoints(
  first: DatasetPoint[],
  second: DatasetPoint[],
  firstLabel: string,
  secondLabel: string,
) {
  const values = new Map<string, Record<string, string | number>>();
  const add = (point: DatasetPoint, label: string) => {
    const key = String(point.x);
    const current = values.get(key) ?? { x: point.x };
    current[label] = point.y;
    values.set(key, current);
  };
  first.forEach((point) => add(point, firstLabel));
  second.forEach((point) => add(point, secondLabel));
  return Array.from(values.values()).sort((left, right) => {
    const leftNumber = toNumber(left.x);
    const rightNumber = toNumber(right.x);
    if (leftNumber !== null && rightNumber !== null) return leftNumber - rightNumber;
    return String(left.x).localeCompare(String(right.x));
  });
}
