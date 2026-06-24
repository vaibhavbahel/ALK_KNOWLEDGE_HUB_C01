/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { researchFiles as mockResearchFiles } from "../data/researchFiles";
import type { ResearchFile } from "../types";

const STORAGE_KEY = "alk-knowledge-hub-uploaded-files";

type ResearchDataContextValue = {
  researchFiles: ResearchFile[];
  uploadedFiles: ResearchFile[];
  addResearchFile: (file: ResearchFile) => void;
};

const ResearchDataContext = createContext<ResearchDataContextValue | null>(null);

function loadUploadedFiles() {
  if (typeof window === "undefined") return [];
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored ? (JSON.parse(stored) as ResearchFile[]) : [];
  } catch {
    return [];
  }
}

export function ResearchDataProvider({ children }: { children: ReactNode }) {
  const [uploadedFiles, setUploadedFiles] = useState<ResearchFile[]>(loadUploadedFiles);

  const addResearchFile = useCallback((file: ResearchFile) => {
    setUploadedFiles((current) => {
      const next = [file, ...current.filter((item) => item.id !== file.id)];
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        console.warn("Uploaded dataset could not be persisted beyond the current browser session.");
      }
      return next;
    });
  }, []);

  const value = useMemo(
    () => ({
      researchFiles: [...uploadedFiles, ...mockResearchFiles],
      uploadedFiles,
      addResearchFile,
    }),
    [uploadedFiles, addResearchFile],
  );

  return <ResearchDataContext.Provider value={value}>{children}</ResearchDataContext.Provider>;
}

export function useResearchData() {
  const context = useContext(ResearchDataContext);
  if (!context) throw new Error("useResearchData must be used within ResearchDataProvider");
  return context;
}
