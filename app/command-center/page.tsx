import { ActiveDisruptions } from "@/components/command-center/active-disruptions";
import { CommandCharts } from "@/components/command-center/command-charts";
import { CommandHeader } from "@/components/command-center/command-header";
import { KpiGrid } from "@/components/command-center/kpi-grid";
import { RetentionAlerts } from "@/components/command-center/retention-alerts";
import {
  getActiveDisruptions,
  getKpis,
  getRetentionAlerts,
  vehicles,
} from "@/lib/demo-data/seed";
import type { Vehicle } from "@/lib/types";

const FLEET_ORDER: { key: Vehicle["status"]; name: string }[] = [
  { key: "in_service", name: "In service" },
  { key: "available", name: "Available" },
  { key: "maintenance", name: "Maintenance" },
  { key: "down", name: "Down" },
];

export default function CommandCenterPage() {
  const kpis = getKpis();
  const disruptions = getActiveDisruptions();
  const alerts = getRetentionAlerts().slice(0, 4);
  const fleetMix = FLEET_ORDER.map((f) => ({
    key: f.key,
    name: f.name,
    value: vehicles.filter((v) => v.status === f.key).length,
  }));

  return (
    <div className="space-y-6">
      <CommandHeader />
      <KpiGrid kpis={kpis} />
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <ActiveDisruptions items={disruptions} />
        </div>
        <RetentionAlerts items={alerts} />
      </div>
      <CommandCharts fleetMix={fleetMix} />
    </div>
  );
}
