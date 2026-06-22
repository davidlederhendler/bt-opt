import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Card, CardHeader } from "@/components/ui/card";
import { RiskBadge } from "@/components/ui/risk-badge";
import type { Driver } from "@/lib/types";
import { cn } from "@/lib/utils";

function initials(name: string) {
  return name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("");
}

function topFactor(d: Driver) {
  if (d.homeTimeScore < 40) return "Low home-time";
  if (d.scheduleVolatilityScore > 60) return "Schedule volatility";
  if (d.compPressureScore > 55) return "Comp pressure";
  return "Satisfaction dip";
}

export function RetentionAlerts({ items }: { items: Driver[] }) {
  return (
    <Card className="flex h-full flex-col">
      <CardHeader
        title="Retention alerts"
        subtitle="Decision-support — human review required"
        action={
          <Link
            href="/retention"
            className="inline-flex items-center gap-1 rounded-lg border border-white/[0.08] px-2.5 py-1.5 text-xs text-muted transition-colors hover:border-accent/40 hover:text-ink"
          >
            Open <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        }
      />
      <div className="mt-3 flex-1 space-y-1.5 px-3 pb-3">
        {items.map((d) => {
          const hero = d.driverCode === "D-014";
          return (
            <Link
              key={d.id}
              href="/retention"
              className={cn(
                "flex items-center gap-3 rounded-xl border p-3 transition-colors",
                hero
                  ? "border-accent/30 bg-accent/[0.06]"
                  : "border-transparent hover:border-white/[0.08] hover:bg-surface/50",
              )}
            >
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-surface text-xs font-semibold text-ink">
                {initials(d.fullName)}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="truncate text-sm font-medium text-ink">
                    {d.fullName}
                  </span>
                  <span className="text-xs text-faint">{d.driverCode}</span>
                </div>
                <div className="text-xs text-muted">
                  {topFactor(d)} · {d.region}
                </div>
              </div>
              <RiskBadge level={d.retentionRiskLevel} score={d.retentionRiskScore} />
            </Link>
          );
        })}
      </div>
    </Card>
  );
}
