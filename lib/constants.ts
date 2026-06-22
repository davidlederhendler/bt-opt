import type { ConstraintCategory, DisruptionType, RoleId } from "./types";
import {
  LayoutDashboard,
  Truck,
  SlidersHorizontal,
  TriangleAlert,
  CalendarClock,
  HeartPulse,
  UserPlus,
  Wrench,
  Leaf,
  AudioLines,
  GitCompareArrows,
  Rocket,
  Database,
  Plug,
  type LucideIcon,
} from "lucide-react";

export const WORKSPACE = {
  appName: "AI Operations",
  workspace: "Demo Fleet Network",
};

export const EMISSIONS_FACTOR_KG_PER_GALLON = 10.18; // diesel
export const AVG_COST_PER_MILE = 1.82;
export const AVG_REVENUE_PER_MILE = 2.64;
export const MILES_REDUCTION_TARGET = 0.15; // ~15% per deck

export interface RoleDef {
  id: RoleId;
  label: string;
  short: string;
  description: string;
}

export const ROLES: RoleDef[] = [
  {
    id: "executive",
    label: "Executive",
    short: "EXEC",
    description: "KPIs, savings, risk, capacity, emissions, scenarios.",
  },
  {
    id: "dispatcher",
    label: "Dispatcher / Fleet Planner",
    short: "DISP",
    description: "Loads, routes, disruptions, next-best-move.",
  },
  {
    id: "driver_manager",
    label: "Driver Manager / HR",
    short: "HR",
    description: "Retention risk, satisfaction, candidates.",
  },
  {
    id: "maintenance",
    label: "Maintenance Manager",
    short: "MAINT",
    description: "Vehicle health, predictive maintenance, downtime.",
  },
  {
    id: "analyst",
    label: "Analyst / AI Operator",
    short: "AI",
    description: "Model outputs, confidence, simulations, data.",
  },
];

export interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
  roles: RoleId[]; // roles that emphasize this item
}

export interface NavSection {
  title: string;
  items: NavItem[];
}

const ALL: RoleId[] = [
  "executive",
  "dispatcher",
  "driver_manager",
  "maintenance",
  "analyst",
];

export const NAV_SECTIONS: NavSection[] = [
  {
    title: "Overview",
    items: [
      { href: "/command-center", label: "Command Center", icon: LayoutDashboard, roles: ALL },
    ],
  },
  {
    title: "Operations",
    items: [
      { href: "/disruptions", label: "Disruptions", icon: TriangleAlert, roles: ["dispatcher", "executive"] },
      { href: "/optimization", label: "Optimization Lab", icon: SlidersHorizontal, roles: ["dispatcher", "analyst"] },
      { href: "/fleet", label: "Fleet Operations", icon: Truck, roles: ["dispatcher", "executive"] },
      { href: "/scheduling", label: "Scheduling", icon: CalendarClock, roles: ["dispatcher", "driver_manager"] },
    ],
  },
  {
    title: "Workforce",
    items: [
      { href: "/retention", label: "Retention", icon: HeartPulse, roles: ["driver_manager", "executive"] },
      { href: "/hiring", label: "Hiring", icon: UserPlus, roles: ["driver_manager"] },
      { href: "/voice-insights", label: "Voice Insights", icon: AudioLines, roles: ["driver_manager", "analyst"] },
    ],
  },
  {
    title: "Assets & Sustainability",
    items: [
      { href: "/maintenance", label: "Maintenance", icon: Wrench, roles: ["maintenance"] },
      { href: "/fuel-carbon", label: "Fuel & Carbon", icon: Leaf, roles: ["executive", "maintenance"] },
    ],
  },
  {
    title: "Intelligence",
    items: [
      { href: "/scenarios", label: "Scenarios", icon: GitCompareArrows, roles: ["executive", "dispatcher"] },
      { href: "/ai-readiness", label: "AI Readiness", icon: Rocket, roles: ["analyst", "executive"] },
    ],
  },
  {
    title: "Data & Setup",
    items: [
      { href: "/data", label: "Data & Imports", icon: Database, roles: ["analyst"] },
      { href: "/integrations", label: "Integrations", icon: Plug, roles: ["analyst"] },
    ],
  },
];

export const NAV: NavItem[] = NAV_SECTIONS.flatMap((s) => s.items);

export interface DtweDef {
  category: ConstraintCategory;
  letter: "D" | "T" | "W" | "E";
  label: string;
  colorVar: string;
  hex: string;
}

export const DTWE: Record<ConstraintCategory, DtweDef> = {
  demand: { category: "demand", letter: "D", label: "Demand", colorVar: "dtwe-d", hex: "#5B8DEF" },
  travel_time: { category: "travel_time", letter: "T", label: "Travel time", colorVar: "dtwe-t", hex: "#46C2B8" },
  workforce: { category: "workforce", letter: "W", label: "Workforce", colorVar: "dtwe-w", hex: "#B083E0" },
  equipment: { category: "equipment", letter: "E", label: "Equipment", colorVar: "dtwe-e", hex: "#E0824A" },
};

export const DISRUPTION_LABELS: Record<DisruptionType, string> = {
  DRIVER_UNAVAILABLE: "Driver unavailable",
  VEHICLE_DOWN: "Vehicle down",
  CLIENT_CANCELLED: "Client cancelled",
  ROAD_INCIDENT: "Road incident",
  WEATHER_RISK: "Weather risk",
  EQUIPMENT_SHORTAGE: "Equipment shortage",
  DEMAND_SPIKE: "Demand spike",
};

export interface CityDef {
  name: string;
  lat: number;
  lng: number;
}

export const REGIONS: CityDef[] = [
  { name: "Winnipeg", lat: 49.8951, lng: -97.1384 },
  { name: "Toronto", lat: 43.6532, lng: -79.3832 },
  { name: "Montreal", lat: 45.5019, lng: -73.5674 },
  { name: "Calgary", lat: 51.0447, lng: -114.0719 },
  { name: "Vancouver", lat: 49.2827, lng: -123.1207 },
  { name: "Regina", lat: 50.4452, lng: -104.6189 },
  { name: "Saskatoon", lat: 52.1332, lng: -106.67 },
  { name: "Chicago", lat: 41.8781, lng: -87.6298 },
  { name: "Minneapolis", lat: 44.9778, lng: -93.265 },
  { name: "Detroit", lat: 42.3314, lng: -83.0458 },
];

export const CARGO_TYPES = [
  "Dry van",
  "Refrigerated",
  "Retail",
  "Automotive",
  "Food & beverage",
  "Time-sensitive",
  "Hazmat",
] as const;
