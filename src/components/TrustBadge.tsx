import { BadgeCheck, CircleAlert, CircleDashed, Clock3, FileCheck2 } from "lucide-react";

const statusConfig: Record<string, { className: string; icon: typeof BadgeCheck }> = {
  Validated: { className: "trust--validated", icon: BadgeCheck },
  Approved: { className: "trust--approved", icon: FileCheck2 },
  "Requires review": { className: "trust--review", icon: CircleAlert },
  Exploratory: { className: "trust--exploratory", icon: CircleDashed },
  Draft: { className: "trust--draft", icon: CircleDashed },
  Transcribed: { className: "trust--transcribed", icon: Clock3 },
  Completed: { className: "trust--approved", icon: FileCheck2 },
  "In progress": { className: "trust--transcribed", icon: Clock3 },
  Archived: { className: "trust--draft", icon: CircleDashed },
};

export function TrustBadge({ status }: { status: string }) {
  const config = statusConfig[status] ?? statusConfig.Draft;
  const Icon = config.icon;
  return (
    <span className={`trust-badge ${config.className}`}>
      <Icon size={13} />
      {status}
    </span>
  );
}
