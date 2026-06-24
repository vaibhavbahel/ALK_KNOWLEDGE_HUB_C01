/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  initialResearchGroupMembers,
  initialSharedProjects,
  researchGroup,
} from "../data/researchGroup";
import type {
  ResearchGroupMember,
  SharedResearchProject,
} from "../types";

const MEMBERS_STORAGE_KEY = "alk-knowledge-hub-research-group-members";
const PROJECTS_STORAGE_KEY = "alk-knowledge-hub-research-group-projects";

type NewMember = Omit<ResearchGroupMember, "id" | "initials" | "joinedAt" | "status">;

type ResearchGroupContextValue = {
  group: typeof researchGroup;
  currentUser: ResearchGroupMember;
  members: ResearchGroupMember[];
  projects: SharedResearchProject[];
  enrollMember: (member: NewMember) => ResearchGroupMember;
};

const ResearchGroupContext = createContext<ResearchGroupContextValue | null>(null);

function loadStored<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const stored = window.localStorage.getItem(key);
    return stored ? (JSON.parse(stored) as T) : fallback;
  } catch {
    return fallback;
  }
}

function initialsFor(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

export function ResearchGroupProvider({ children }: { children: ReactNode }) {
  const [members, setMembers] = useState<ResearchGroupMember[]>(() =>
    loadStored(MEMBERS_STORAGE_KEY, initialResearchGroupMembers),
  );
  const [projects, setProjects] = useState<SharedResearchProject[]>(() =>
    loadStored(PROJECTS_STORAGE_KEY, initialSharedProjects),
  );

  const enrollMember = useCallback((member: NewMember) => {
    const enrolled: ResearchGroupMember = {
      ...member,
      id: `MEM-${Date.now()}`,
      initials: initialsFor(member.name),
      joinedAt: new Date().toISOString().slice(0, 10),
      status: "Active",
    };

    setMembers((current) => {
      const next = [...current, enrolled];
      window.localStorage.setItem(MEMBERS_STORAGE_KEY, JSON.stringify(next));
      return next;
    });
    setProjects((current) => {
      const next = current.map((project) =>
        enrolled.projectIds.includes(project.id)
          ? { ...project, memberIds: [...new Set([...project.memberIds, enrolled.id])] }
          : project,
      );
      window.localStorage.setItem(PROJECTS_STORAGE_KEY, JSON.stringify(next));
      return next;
    });
    return enrolled;
  }, []);

  const value = useMemo(
    () => ({
      group: researchGroup,
      currentUser:
        members.find((member) => member.isCurrentUser) ?? initialResearchGroupMembers[0],
      members,
      projects,
      enrollMember,
    }),
    [members, projects, enrollMember],
  );

  return <ResearchGroupContext.Provider value={value}>{children}</ResearchGroupContext.Provider>;
}

export function useResearchGroup() {
  const context = useContext(ResearchGroupContext);
  if (!context) throw new Error("useResearchGroup must be used within ResearchGroupProvider");
  return context;
}
