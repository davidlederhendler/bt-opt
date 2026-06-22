"use client";

import {
  Boxes,
  Fuel,
  Gauge,
  HeartPulse,
  Leaf,
  PiggyBank,
  TrendingUp,
  TriangleAlert,
} from "lucide-react";
import { MetricCard } from "@/components/ui/metric-card";
import type { Kpis } from "@/lib/types";
import { formatCurrency, formatNumber, formatPct } from "@/lib/utils";

export function KpiGrid({ kpis }: { kpis: Kpis }) {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
      <MetricCard
        index={0}
        label="Active loads"
        value={kpis.activeLoads}
        format={(n) => formatNumber(Math.round(n))}
        icon={Boxes}
        footer="in flight this week"
      />
      <MetricCard
        index={1}
        label="At-risk loads"
        value={kpis.atRiskLoads}
        format={(n) => formatNumber(Math.round(n))}
        icon={TriangleAlert}
        delta="needs action"
        tone="down"
      />
      <MetricCard
        index={2}
        label="On-time forecast"
        value={kpis.onTimeForecastPct}
        format={(n) => formatPct(n, 1)}
        icon={TrendingUp}
        delta="+1.4 pts vs baseline"
        tone="up"
      />
      <MetricCard
        index={3}
        label="Projected savings"
        value={kpis.projectedSavingsAnnual}
        format={(n) => formatCurrency(n, true)}
        icon={PiggyBank}
        footer="annualized run-rate"
        accent
      />
      <MetricCard
        index={4}
        label="Fuel saved"
        value={kpis.fuelSavedGallons}
        format={(n) => `${formatNumber(n, true)} gal`}
        icon={Fuel}
        footer="weekly, vs naive plan"
      />
      <MetricCard
        index={5}
        label="CO₂ reduced"
        value={kpis.co2ReducedKg / 1000}
        format={(n) => `${n.toFixed(1)} t`}
        icon={Leaf}
        delta="−15% miles"
        tone="up"
      />
      <MetricCard
        index={6}
        label="Retention alerts"
        value={kpis.retentionAlerts}
        format={(n) => formatNumber(Math.round(n))}
        icon={HeartPulse}
        delta="drivers flagged"
        tone="down"
      />
      <MetricCard
        index={7}
        label="Fleet utilization"
        value={kpis.fleetUtilizationPct}
        format={(n) => formatPct(n, 1)}
        icon={Gauge}
        footer="tractors in service"
      />
    </div>
  );
}
