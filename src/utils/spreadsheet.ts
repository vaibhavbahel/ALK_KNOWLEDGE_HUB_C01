import readXlsxFile, { type CellValue } from "read-excel-file/browser";
import type { ParsedSpreadsheet } from "../types";

const MAX_FILE_SIZE = 10 * 1024 * 1024;
const MAX_STORED_ROWS = 500;

function normalizeCell(value: unknown): string | number {
  if (value === null || value === undefined) return "";
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  if (typeof value === "boolean") return value ? "TRUE" : "FALSE";
  if (typeof value === "string" || typeof value === "number") return value;
  return String(value);
}

function uniqueHeaders(values: (CellValue | null)[]) {
  const used = new Map<string, number>();
  return values.map((value, index) => {
    const base = String(normalizeCell(value)).trim() || `Column ${index + 1}`;
    const count = used.get(base) ?? 0;
    used.set(base, count + 1);
    return count === 0 ? base : `${base} (${count + 1})`;
  });
}

function rowsToObjects(rows: (CellValue | null)[][]) {
  const firstContentRow = rows.findIndex((row) =>
    row.some((cell) => String(normalizeCell(cell)).trim() !== ""),
  );
  if (firstContentRow < 0) throw new Error("The spreadsheet does not contain any data.");

  const headers = uniqueHeaders(rows[firstContentRow]);
  const dataRows = rows
    .slice(firstContentRow + 1)
    .filter((row) => row.some((cell) => String(normalizeCell(cell)).trim() !== ""));

  return {
    headers,
    rowCount: dataRows.length,
    rows: dataRows.slice(0, MAX_STORED_ROWS).map((row) =>
      Object.fromEntries(headers.map((header, index) => [header, normalizeCell(row[index] ?? null)])),
    ),
  };
}

function parseDelimitedText(text: string, delimiter: string) {
  const rows: string[][] = [];
  let row: string[] = [];
  let value = "";
  let quoted = false;

  for (let index = 0; index < text.length; index += 1) {
    const character = text[index];
    const next = text[index + 1];
    if (character === '"') {
      if (quoted && next === '"') {
        value += '"';
        index += 1;
      } else {
        quoted = !quoted;
      }
    } else if (character === delimiter && !quoted) {
      row.push(value);
      value = "";
    } else if ((character === "\n" || character === "\r") && !quoted) {
      if (character === "\r" && next === "\n") index += 1;
      row.push(value);
      if (row.some((cell) => cell.trim() !== "")) rows.push(row);
      row = [];
      value = "";
    } else {
      value += character;
    }
  }
  row.push(value);
  if (row.some((cell) => cell.trim() !== "")) rows.push(row);
  return rows;
}

function coerceDelimitedValue(value: string): string | number {
  const trimmed = value.trim();
  if (!trimmed) return "";
  const normalized = trimmed.replace(/,/g, "").replace(/%$/, "");
  const number = Number(normalized);
  return Number.isFinite(number) ? number : trimmed;
}

export async function parseSpreadsheet(file: File): Promise<ParsedSpreadsheet> {
  if (file.size > MAX_FILE_SIZE) {
    throw new Error("The file is larger than 10 MB. Use a smaller prototype dataset.");
  }

  const extension = file.name.split(".").pop()?.toLowerCase();
  if (!extension || !["xlsx", "csv", "tsv"].includes(extension)) {
    throw new Error("Select an XLSX, CSV, or TSV data sheet.");
  }

  if (extension === "xlsx") {
    const sheets = await readXlsxFile(file);
    const firstSheet = sheets[0];
    if (!firstSheet) throw new Error("The workbook does not contain a worksheet.");
    const parsed = rowsToObjects(firstSheet.data);
    return {
      fileName: file.name,
      format: "xlsx",
      sheetName: firstSheet.sheet,
      rows: parsed.rows,
      rowCount: parsed.rowCount,
      columnCount: parsed.headers.length,
      columns: parsed.headers,
    };
  }

  const delimiter = extension === "tsv" ? "\t" : ",";
  const rawRows = parseDelimitedText(await file.text(), delimiter);
  const parsed = rowsToObjects(rawRows);
  return {
    fileName: file.name,
    format: extension as "csv" | "tsv",
    sheetName: "Data",
    rows: parsed.rows.map((row) =>
      Object.fromEntries(Object.entries(row).map(([key, value]) => [key, coerceDelimitedValue(String(value))])),
    ),
    rowCount: parsed.rowCount,
    columnCount: parsed.headers.length,
    columns: parsed.headers,
  };
}
