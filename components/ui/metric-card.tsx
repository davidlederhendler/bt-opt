"use client";

import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { CountUp } from "./count-up";

export type DeltaTone = "up" | "down" | "neutral";

export function MetricCard({
  label,
  value,
  format,
  delta,
  tone = "neutral",
  icon: Icon,
  footer,
  accent = false,
  index = 0,
}: {
  label: string;
  value: number;
  format: (n: number) => string;
  delta?: string;
  tone?: DeltaTone;
  icon?: LucideIcon;
  footer?: string;
  accent?: boolean;
  index?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "group relative overflow-hidden rounded-2xl border bg-panel p-5 shadow-card transition-colors",
        accent
          ? "border-accent/40 bg-gradient-to-b from-accent/[0.12] to-transparent"
          : "border-white/[0.06] hover:border-white/[0.12]",
      )}
    >
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium uppercase tracking-wider text-muted">
          {label}
        </span>
        {Icon && (
          <Icon
            className={cn(
              "h-4 w-4 transition-colors",
              accent ? "text-accent" : "text-faint group-hover:text-accent",
            )}
          />
        )}
      </div>
      <div className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink tnum">
        <CountUp value={value} format={format} />
      </div>
      {(delta || footer) && (
        <div className="mt-2 flex items-center gap-2 text-xs">
          {delta && (
            <span
              className={cn(
                "font-medium tnum",
                tone === "up" && "text-ok",
                tone === "down" && "text-bad",
                tone === "neutral" && "text-muted",
              )}
            >
              {delta}
            </span>
          )}
          {footer && <span className="text-faint">{footer}</span>}
        </div>
      )}
    </motion.div>
  );
}
