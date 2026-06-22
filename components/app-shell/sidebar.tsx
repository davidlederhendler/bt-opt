"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV, WORKSPACE } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { useRole } from "./role-context";

export function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const { role } = useRole();

  return (
    <aside className="flex h-full min-h-screen w-full flex-col border-r border-white/[0.06] bg-panel/60 backdrop-blur">
      <div className="flex items-center gap-3 px-5 py-5">
        <div className="grid h-9 w-9 place-items-center rounded-xl bg-accent font-display text-lg font-bold text-bg shadow-glow">
          B
        </div>
        <div className="leading-tight">
          <div className="font-display text-sm font-semibold text-ink">
            {WORKSPACE.appName}
          </div>
          <div className="text-[11px] text-muted">{WORKSPACE.workspace}</div>
        </div>
      </div>

      <nav className="flex-1 space-y-0.5 overflow-y-auto px-3 pb-4">
        {NAV.map((item) => {
          const active =
            pathname === item.href || pathname.startsWith(item.href + "/");
          const emphasized = item.roles.includes(role);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={cn(
                "group relative flex items-center gap-3 rounded-xl px-3 py-2 text-sm transition-colors",
                active
                  ? "bg-surface text-ink"
                  : "text-muted hover:bg-surface/60 hover:text-ink",
                !emphasized && !active && "opacity-55",
              )}
            >
              {active && (
                <span
                  className="absolute left-0 top-1/2 h-5 w-0.5 -translate-y-1/2 rounded-full bg-accent"
                  aria-hidden
                />
              )}
              <Icon
                className={cn(
                  "h-[18px] w-[18px] shrink-0 transition-colors",
                  active ? "text-accent" : "text-faint group-hover:text-ink",
                )}
              />
              <span className="flex-1 truncate">{item.label}</span>
              {!item.ready && (
                <span className="rounded-full bg-white/[0.06] px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wide text-faint">
                  soon
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-white/[0.06] px-5 py-3 text-[11px] text-faint">
        Demo build · synthetic data · v0.1
      </div>
    </aside>
  );
}
