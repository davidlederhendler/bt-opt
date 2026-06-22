"use client";

import { Quote } from "lucide-react";
import { useRole } from "@/components/app-shell/role-context";
import { ROLES, WORKSPACE } from "@/lib/constants";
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
    <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
      <div>
        <div className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
          {roleDef.label} · Command Center
        </div>
        <h1 className="mt-1 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          Operations Command Center
        </h1>
        <p className="mt-1.5 max-w-xl text-sm text-muted">{SUBTITLE[role]}</p>
      </div>

      <div className="relative max-w-sm rounded-2xl border border-accent/20 bg-gradient-to-br from-accent/[0.1] to-transparent px-4 py-3">
        <Quote className="absolute right-3 top-3 h-4 w-4 text-accent/40" />
        <p className="pr-5 font-display text-sm italic leading-snug text-ink">
          &ldquo;{WORKSPACE.tagline}&rdquo;
        </p>
        <p className="mt-1 text-xs text-muted">— {WORKSPACE.taglineAttribution}</p>
      </div>
    </div>
  );
}
