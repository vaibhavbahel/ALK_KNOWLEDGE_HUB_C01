import type { ReactNode } from "react";

export function MetadataBadge({
  children,
  tone = "neutral",
}: {
  children: ReactNode;
  tone?: "neutral" | "blue" | "green" | "purple";
}) {
  return <span className={`metadata-badge metadata-badge--${tone}`}>{children}</span>;
}
