"use client";

import {
  Area,
  AreaChart,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card, CardHeader } from "@/components/ui/card";
import { mulberry32, round } from "@/lib/utils";

export interface FleetSlice {
  name: string;
  key: string;
  value: number;
}

const FLEET_COLORS: Record<string, string> = {
  in_service: "#5B8DEF",
  available: "#5BBB7B",
  maintenance: "#E0A341",
  down: "#D9534F",
};

function onTimeSeries() {
  const rng = mulberry32(140725);
  return Array.from({ length: 14 }, (_, i) => ({
    day: `${i + 1}`,
    value: round(92 + rng() * 3.5 + (i > 9 ? 0.7 : 0), 1),
  }));
}

const tooltipStyle = {
  background: "#2C3438",
  border: "1px solid rgba(245,242,234,0.12)",
  borderRadius: 10,
  color: "#F5F2EA",
  fontSize: 12,
};

export function CommandCharts({ fleetMix }: { fleetMix: FleetSlice[] }) {
  const data = onTimeSeries();
  const fleetTotal = fleetMix.reduce((s, f) => s + f.value, 0);

  return (
    <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
      <Card className="pb-4">
        <CardHeader
          title="On-time performance"
          subtitle="Trailing 14 days · % of loads delivered on time"
        />
        <div className="mt-4 h-[220px] w-full px-2">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 6, right: 12, left: -18, bottom: 0 }}>
              <defs>
                <linearGradient id="otGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#BE9860" stopOpacity={0.35} />
                  <stop offset="100%" stopColor="#BE9860" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis
                dataKey="day"
                tick={{ fill: "#6E767C", fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                domain={[85, 100]}
                tick={{ fill: "#6E767C", fontSize: 11 }}
                axisLine={false}
                tickLine={false}
                width={40}
              />
              <Tooltip
                contentStyle={tooltipStyle}
                formatter={(value) => [`${value}%`, "On-time"]}
                labelFormatter={(l) => `Day ${l}`}
              />
              <Area
                type="monotone"
                dataKey="value"
                stroke="#BE9860"
                strokeWidth={2}
                fill="url(#otGrad)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Card className="pb-4">
        <CardHeader title="Fleet status" subtitle={`${fleetTotal} tractors`} />
        <div className="mt-2 flex items-center gap-2">
          <div className="h-[180px] w-1/2">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={fleetMix}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={48}
                  outerRadius={72}
                  paddingAngle={2}
                  stroke="none"
                >
                  {fleetMix.map((slice) => (
                    <Cell key={slice.key} fill={FLEET_COLORS[slice.key]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={tooltipStyle} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <ul className="flex-1 space-y-2 pr-3">
            {fleetMix.map((slice) => (
              <li key={slice.key} className="flex items-center gap-2 text-sm">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ background: FLEET_COLORS[slice.key] }}
                />
                <span className="flex-1 text-muted">{slice.name}</span>
                <span className="tnum font-medium text-ink">{slice.value}</span>
              </li>
            ))}
          </ul>
        </div>
      </Card>
    </div>
  );
}
