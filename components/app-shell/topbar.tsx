"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Calendar, ChevronDown, GitCompareArrows, Menu, Search } from "lucide-react";
import { NAV, ROLES, WORKSPACE } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { useRole } from "./role-context";

function useClickOutside(onClose: () => void) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) onClose();
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [onClose]);
  return ref;
}

export function Topbar({ onMenu }: { onMenu: () => void }) {
  const router = useRouter();
  const { role, setRole } = useRole();
  const [roleOpen, setRoleOpen] = useState(false);
  const [jumpOpen, setJumpOpen] = useState(false);
  const [dateRange, setDateRange] = useState("This week");
  const [scenario, setScenario] = useState("Live plan");

  const roleRef = useClickOutside(() => setRoleOpen(false));
  const jumpRef = useClickOutside(() => setJumpOpen(false));
  const activeRole = ROLES.find((r) => r.id === role)!;

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-white/[0.06] bg-bg/80 px-4 backdrop-blur-md sm:px-6">
      <button
        onClick={onMenu}
        className="grid h-9 w-9 place-items-center rounded-lg text-muted hover:bg-surface hover:text-ink lg:hidden"
        aria-label="Open navigation"
      >
        <Menu className="h-5 w-5" />
      </button>

      <div className="hidden items-center gap-2 rounded-lg bg-surface/60 px-3 py-1.5 text-sm text-muted sm:flex">
        <span className="h-2 w-2 rounded-full bg-ok" />
        {WORKSPACE.workspace}
      </div>

      {/* Date selector */}
      <label className="hidden items-center gap-2 rounded-lg border border-white/[0.07] bg-surface/40 px-2.5 py-1.5 text-sm text-muted md:flex">
        <Calendar className="h-4 w-4 text-faint" />
        <select
          value={dateRange}
          onChange={(e) => setDateRange(e.target.value)}
          className="bg-transparent text-ink outline-none"
          aria-label="Date range"
        >
          {["Today", "This week", "This month", "This quarter"].map((o) => (
            <option key={o} className="bg-panel text-ink">
              {o}
            </option>
          ))}
        </select>
      </label>

      <div className="ml-auto flex items-center gap-2">
        {/* Scenario selector */}
        <label className="hidden items-center gap-2 rounded-lg border border-white/[0.07] bg-surface/40 px-2.5 py-1.5 text-sm text-muted lg:flex">
          <GitCompareArrows className="h-4 w-4 text-faint" />
          <select
            value={scenario}
            onChange={(e) => setScenario(e.target.value)}
            className="bg-transparent text-ink outline-none"
            aria-label="Scenario"
          >
            {["Live plan", "Accepted plan", "Baseline"].map((o) => (
              <option key={o} className="bg-panel text-ink">
                {o}
              </option>
            ))}
          </select>
        </label>

        {/* Quick jump / command */}
        <div className="relative" ref={jumpRef}>
          <button
            onClick={() => setJumpOpen((v) => !v)}
            className="flex items-center gap-2 rounded-lg border border-white/[0.07] bg-surface/40 px-3 py-1.5 text-sm text-muted hover:text-ink"
          >
            <Search className="h-4 w-4" />
            <span className="hidden sm:inline">Jump to…</span>
            <kbd className="hidden rounded bg-white/[0.06] px-1.5 text-[10px] text-faint sm:inline">
              ⌘K
            </kbd>
          </button>
          {jumpOpen && (
            <div className="absolute right-0 mt-2 max-h-80 w-60 overflow-y-auto rounded-xl border border-white/[0.08] bg-elevated p-1.5 shadow-pop">
              {NAV.map((item) => (
                <button
                  key={item.href}
                  onClick={() => {
                    router.push(item.href);
                    setJumpOpen(false);
                  }}
                  className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm text-muted hover:bg-surface hover:text-ink"
                >
                  <item.icon className="h-4 w-4 text-faint" />
                  {item.label}
                  {!item.ready && (
                    <span className="ml-auto text-[10px] uppercase text-faint">
                      soon
                    </span>
                  )}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Role switcher */}
        <div className="relative" ref={roleRef}>
          <button
            onClick={() => setRoleOpen((v) => !v)}
            className="flex items-center gap-2 rounded-lg border border-accent/30 bg-accent/10 px-3 py-1.5 text-sm text-ink hover:bg-accent/15"
          >
            <span className="grid h-6 w-6 place-items-center rounded-md bg-accent text-[10px] font-bold text-bg">
              {activeRole.short}
            </span>
            <span className="hidden max-w-[160px] truncate sm:inline">
              {activeRole.label}
            </span>
            <ChevronDown className="h-4 w-4 text-muted" />
          </button>
          {roleOpen && (
            <div className="absolute right-0 mt-2 w-72 rounded-xl border border-white/[0.08] bg-elevated p-1.5 shadow-pop">
              <div className="px-2.5 py-1.5 text-[11px] uppercase tracking-wider text-faint">
                View as role
              </div>
              {ROLES.map((r) => (
                <button
                  key={r.id}
                  onClick={() => {
                    setRole(r.id);
                    setRoleOpen(false);
                  }}
                  className={cn(
                    "flex w-full items-start gap-2.5 rounded-lg px-2.5 py-2 text-left hover:bg-surface",
                    r.id === role && "bg-surface",
                  )}
                >
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-md bg-white/[0.06] text-[10px] font-bold text-muted">
                    {r.short}
                  </span>
                  <span className="leading-tight">
                    <span className="block text-sm text-ink">{r.label}</span>
                    <span className="block text-[11px] text-muted">
                      {r.description}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
