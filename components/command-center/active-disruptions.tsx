import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { Card, CardHeader } from "@/components/ui/card";
import { ConstraintPill } from "@/components/ui/constraint-pill";
import { DISRUPTION_LABELS } from "@/lib/constants";
import { NOW } from "@/lib/demo-data/seed";
import type { Disruption } from "@/lib/types";
import { cn } from "@/lib/utils";

function ago(iso: string) {
  const m = Math.max(1, Math.round((NOW - new Date(iso).getTime()) / 60000));
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  return `${h}h ${m % 60}m ago`;
}

const SEV_DOT: Record<Disruption["severity"], string> = {
  critical: "bg-bad",
  high: "bg-bad",
  medium: "bg-warn",
  low: "bg-ok",
};

export function ActiveDisruptions({ items }: { items: Disruption[] }) {
  return (
    <Card className="flex h-full flex-col">
      <CardHeader
        title="Active disruptions"
        subtitle={`${items.length} open · ranked by severity`}
        action={
          <Link
            href="/disruptions"
            className="inline-flex items-center gap-1 rounded-lg border border-white/[0.08] px-2.5 py-1.5 text-xs text-muted transition-colors hover:border-accent/40 hover:text-ink"
          >
            Command Center <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        }
      />
      <div className="mt-3 flex-1 space-y-1.5 px-3 pb-3">
        {items.slice(0, 5).map((d) => {
          const hero = d.disruptionCode === "DSR-441";
          return (
            <Link
              key={d.id}
              href="/disruptions"
              className={cn(
                "group flex items-start gap-3 rounded-xl border p-3 transition-colors",
                hero
                  ? "border-bad/40 bg-bad/[0.06]"
                  : "border-transparent hover:border-white/[0.08] hover:bg-surface/50",
              )}
            >
              <span className="relative mt-1 flex h-2.5 w-2.5 shrink-0">
                {hero && (
                  <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full" />
                )}
                <span
                  className={cn(
                    "inline-flex h-2.5 w-2.5 rounded-full",
                    SEV_DOT[d.severity],
                  )}
                />
              </span>

              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="truncate text-sm font-medium text-ink">
                    {d.title}
                  </span>
                </div>
                <p className="mt-0.5 line-clamp-1 text-xs text-muted">
                  {d.description}
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-2 text-[11px] text-faint">
                  <ConstraintPill category={d.constraintCategory} />
                  <span className="rounded bg-white/[0.05] px-1.5 py-0.5 font-medium uppercase tracking-wide">
                    {DISRUPTION_LABELS[d.disruptionType]}
                  </span>
                  <span>{d.disruptionCode}</span>
                  <span>·</span>
                  <span>{ago(d.detectedAt)}</span>
                  {d.impactedLoadCodes.length > 0 && (
                    <>
                      <span>·</span>
                      <span className="text-bad">
                        {d.impactedLoadCodes.length} loads at risk
                      </span>
                    </>
                  )}
                </div>
              </div>

              <ChevronRight className="mt-1 h-4 w-4 shrink-0 text-faint transition-transform group-hover:translate-x-0.5 group-hover:text-ink" />
            </Link>
          );
        })}
      </div>
    </Card>
  );
}
