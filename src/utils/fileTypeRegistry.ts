export const fileTypeRegistry: Record<
  string,
  {
    category: string;
    preview: string;
    searchable: boolean;
    comparable: boolean;
  }
> = {
  xlsx: { category: "tabular", preview: "table", searchable: true, comparable: true },
  csv: { category: "tabular", preview: "table", searchable: true, comparable: true },
  tsv: { category: "tabular", preview: "table", searchable: true, comparable: true },
  pdf: { category: "text", preview: "document", searchable: true, comparable: false },
  docx: { category: "text", preview: "document", searchable: true, comparable: false },
  txt: { category: "text", preview: "document", searchable: true, comparable: false },
  md: { category: "text", preview: "document", searchable: true, comparable: false },
  png: { category: "image", preview: "image", searchable: true, comparable: false },
  jpg: { category: "image", preview: "image", searchable: true, comparable: false },
  tif: { category: "image", preview: "image", searchable: true, comparable: false },
  tiff: { category: "image", preview: "image", searchable: true, comparable: false },
  mp3: { category: "audio", preview: "audio-transcript", searchable: true, comparable: false },
  wav: { category: "audio", preview: "audio-transcript", searchable: true, comparable: false },
  m4a: { category: "audio", preview: "audio-transcript", searchable: true, comparable: false },
  zip: { category: "package", preview: "package-summary", searchable: true, comparable: false },
  ipynb: { category: "analysis", preview: "analysis", searchable: true, comparable: true },
};
