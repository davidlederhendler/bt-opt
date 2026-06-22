"use client";

import { useRole } from "@/components/app-shell/role-context";
import { ROLES } from "@/lib/constants";
import type { RoleId } from "@/lib/types";

const SUBTITLE: Record<RoleId, string> = {
  executive: "Fleet-wide performance, savings, and risk — at a glance.",
  dispatcher: "Live operations, active disruptions, and the next best move.",
  driver_manager: "Workforce health and retention signals across the fleet.",
  maintenance: "Vehicle health and downtime risk across the fleet.",
  analyst: "Model outputs, confidence, and data readiness.",
};

export function CommandHeader() {
  const { role } = useRole();
  const roleDef = ROLES.find((r) => r.id === role)!;

  return (
    <div className="flex flex-col gap-2">
      <div className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
        {roleDef.label} · Command Center
      </div>
      <h1 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
        Operations Command Center
      </h1>
      <p className="max-w-xl text-sm text-muted">{SUBTITLE[role]}</p>
    </div>
  );
}
