import { STATUS_COLORS, stageLabel, statusLabel } from "@/lib/labels";
import type { CandidateStatus } from "@/types/candidate";

export function StatusBadge({ status }: { status: string }) {
  const color = STATUS_COLORS[status as CandidateStatus] ?? "bg-slate-100 text-slate-700";
  return (
    <span className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${color}`}>
      {statusLabel(status)}
    </span>
  );
}

export function StageBadge({ stage }: { stage: string }) {
  return (
    <span className="inline-block rounded-full border border-slate-200 px-2 py-0.5 text-xs text-slate-700">
      {stageLabel(stage)}
    </span>
  );
}
