import {
  Archive,
  AudioLines,
  BarChart3,
  FileImage,
  FileSpreadsheet,
  FileText,
  type LucideIcon,
} from "lucide-react";
import type { FileType } from "../types";

const iconMap: Record<FileType, LucideIcon> = {
  text: FileText,
  tabular: FileSpreadsheet,
  image: FileImage,
  audio: AudioLines,
  package: Archive,
  analysis: BarChart3,
};

export function DataTypeIcon({
  type,
  size = 20,
}: {
  type: FileType;
  size?: number;
}) {
  const Icon = iconMap[type];
  return (
    <span className={`data-icon data-icon--${type}`}>
      <Icon size={size} />
    </span>
  );
}
