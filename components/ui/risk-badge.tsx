import { cn } from "@/lib/utils";
import type { RiskLevel } from "@/lib/types";

const CLS: Record<RiskLevel, string> = {
  low: "bg-ok/15 text-ok border-ok/30",
  medium: "bg-warn/15 text-warn border-warn/30",
  high: "bg-bad/15 text-bad border-bad/30",
  critical: "bg-bad/25 text-bad border-bad/50",
};

export function RiskBadge({
  level,
  score,
}: {
  level: RiskLevel;
  score?: number;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-xs font-semibold uppercase tracking-wide",
        CLS[level],
      )}
    >
      {level}
      {score !== undefined && <span className="tnum opacity-80">{score}</span>}
    </span>
  );
}
