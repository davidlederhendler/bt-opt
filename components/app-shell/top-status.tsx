"use client";

import { useEffect, useState } from "react";
import { CloudSun, Clock } from "lucide-react";

// Illustrative current conditions for Winnipeg. Live data would come from
// Open-Meteo (no key required), but api.open-meteo.com must be added to the
// environment's network allowlist first; until then this is a static value.
const WEATHER = { city: "Winnipeg", tempC: 21, condition: "Partly cloudy" };

export function TopStatus() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const dateStr = now
    ? now.toLocaleDateString(undefined, {
        weekday: "short",
        month: "short",
        day: "numeric",
      })
    : "—";
  const timeStr = now
    ? now.toLocaleTimeString(undefined, {
        hour: "numeric",
        minute: "2-digit",
        second: "2-digit",
      })
    : "—:—:—";

  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center gap-2 rounded-lg border border-white/[0.07] bg-surface/40 px-2.5 py-1.5 text-sm">
        <CloudSun className="h-4 w-4 text-accent" />
        <span className="hidden text-muted sm:inline">{WEATHER.city}</span>
        <span className="tnum font-medium text-ink">{WEATHER.tempC}°C</span>
        <span className="hidden text-faint lg:inline">{WEATHER.condition}</span>
      </div>
      <div className="hidden items-center gap-2 rounded-lg border border-white/[0.07] bg-surface/40 px-2.5 py-1.5 text-sm md:flex">
        <Clock className="h-4 w-4 text-faint" />
        <span className="text-muted">{dateStr}</span>
        <span className="tnum font-medium text-ink">{timeStr}</span>
      </div>
    </div>
  );
}
