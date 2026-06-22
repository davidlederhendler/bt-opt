import {
  AVG_COST_PER_MILE,
  AVG_REVENUE_PER_MILE,
  CARGO_TYPES,
  EMISSIONS_FACTOR_KG_PER_GALLON,
  MILES_REDUCTION_TARGET,
  REGIONS,
} from "@/lib/constants";
import type {
  Disruption,
  Driver,
  Kpis,
  Load,
  LoadStatus,
  RiskLevel,
  Vehicle,
} from "@/lib/types";
import { haversineMiles, mulberry32, pick, randInt, round } from "@/lib/utils";

/** Fixed reference "now" — keeps SSR/CSR deterministic (no hydration drift). */
export const NOW = new Date("2024-12-31T14:20:00Z").getTime();
export const minutesAgo = (m: number) => new Date(NOW - m * 60000).toISOString();
const daysFromNow = (d: number) => new Date(NOW + d * 86400000).toISOString();

const cityByName = (name: string) =>
  REGIONS.find((c) => c.name === name) ?? REGIONS[0];

function riskLevel(score: number): RiskLevel {
  if (score >= 80) return "critical";
  if (score >= 62) return "high";
  if (score >= 42) return "medium";
  return "low";
}

// ---------------------------------------------------------------------------
// Drivers
// ---------------------------------------------------------------------------
const FIRST = ["Maya", "Andre", "Devon", "Priya", "Marcus", "Elena", "Tomas", "Grace", "Hassan", "Lena", "Cole", "Naomi", "Ravi", "Sara", "Owen", "Kira", "Diego", "Faith", "Liam", "Nadia", "Pavel", "Rosa", "Ian", "Tara", "Victor", "Wendy", "Yusuf", "Zoe", "Brett", "Carmen", "Derek", "Inez", "Jonah", "Kelsey", "Leo"];
const LAST = ["Reyes", "Patel", "Okafor", "Nguyen", "Sokolov", "Tremblay", "Marsh", "Bauer", "Cruz", "Doyle", "Friesen", "Gill", "Haas", "Iqbal", "Jansen", "Klein", "Lefebvre", "Moreau", "Novak", "Owusu", "Park", "Quinn", "Ramos", "Singh", "Thiel", "Ueda", "Vargas", "Wood", "Xu", "Young"];
const ROUTE_TYPES = ["regional", "long-haul", "dedicated", "city"];

function makeDriver(rng: () => number, code: string, name: string): Driver {
  const base = pick(rng, REGIONS);
  const homeTime = randInt(rng, 30, 92);
  const volatility = randInt(rng, 18, 70);
  const comp = randInt(rng, 20, 70);
  const satisfaction = round(
    Math.max(20, 95 - volatility * 0.4 - comp * 0.3 + homeTime * 0.15),
  );
  const risk = round(
    0.25 * volatility +
      0.2 * (100 - satisfaction) +
      0.2 * (100 - homeTime) +
      0.15 * randInt(rng, 5, 40) +
      0.1 * randInt(rng, 5, 50) +
      0.1 * comp,
  );
  return {
    id: code,
    driverCode: code,
    fullName: name,
    region: base.name,
    status: pick(rng, ["active", "available", "resting"]),
    licenseClass: "AZ",
    yearsExperience: randInt(rng, 1, 24),
    homeBase: base.name,
    lat: base.lat + (rng() - 0.5) * 1.4,
    lng: base.lng + (rng() - 0.5) * 1.4,
    hoursRemaining: round(rng() * 11, 1),
    preferenceScore: randInt(rng, 45, 95),
    satisfactionScore: satisfaction,
    retentionRiskScore: risk,
    retentionRiskLevel: riskLevel(risk),
    preferredRouteType: pick(rng, ROUTE_TYPES),
    preferredFreightType: pick(rng, CARGO_TYPES),
    homeTimeScore: homeTime,
    scheduleVolatilityScore: volatility,
    compPressureScore: comp,
  };
}

function buildDrivers(): Driver[] {
  const rng = mulberry32(4410014);
  const list: Driver[] = [];

  // Hero: Maya R. (D-014) — high retention risk, low home-time, volatile schedule.
  const maya = makeDriver(rng, "D-014", "Maya Reyes");
  maya.region = "Manitoba";
  maya.homeBase = "Winnipeg";
  const wpg = cityByName("Winnipeg");
  maya.lat = wpg.lat + 0.2;
  maya.lng = wpg.lng - 0.3;
  maya.status = "active";
  maya.homeTimeScore = 28;
  maya.scheduleVolatilityScore = 74;
  maya.compPressureScore = 66;
  maya.satisfactionScore = 44;
  maya.preferenceScore = 58;
  maya.preferredRouteType = "regional";
  maya.preferredFreightType = "Refrigerated";
  maya.yearsExperience = 6;
  maya.retentionRiskScore = 78;
  maya.retentionRiskLevel = riskLevel(78);
  list.push(maya);

  // Hero: Andre P. (D-087) — strong, rested, the better reassignment target.
  const andre = makeDriver(rng, "D-087", "Andre Park");
  andre.homeBase = "Winnipeg";
  andre.region = "Manitoba";
  andre.lat = wpg.lat - 0.4;
  andre.lng = wpg.lng + 0.5;
  andre.status = "available";
  andre.hoursRemaining = 9.5;
  andre.homeTimeScore = 71;
  andre.scheduleVolatilityScore = 26;
  andre.compPressureScore = 30;
  andre.satisfactionScore = 81;
  andre.preferenceScore = 88;
  andre.preferredRouteType = "long-haul";
  andre.retentionRiskScore = 24;
  andre.retentionRiskLevel = riskLevel(24);
  list.push(andre);

  // Filler drivers to ~35, skipping the hero codes.
  let n = 1;
  while (list.length < 35) {
    if (n === 14 || n === 87) {
      n++;
      continue;
    }
    const code = `D-${String(n).padStart(3, "0")}`;
    const name = `${pick(rng, FIRST)} ${pick(rng, LAST)}`;
    list.push(makeDriver(rng, code, name));
    n++;
  }

  // Ensure a credible cluster of high-risk drivers behind Maya for the story.
  const ranked = list
    .filter((d) => d.driverCode !== "D-014")
    .sort((a, b) => b.retentionRiskScore - a.retentionRiskScore);
  [71, 68, 65, 63].forEach((score, i) => {
    const d = ranked[i];
    if (!d) return;
    d.retentionRiskScore = score;
    d.retentionRiskLevel = riskLevel(score);
    if (d.homeTimeScore > 45) d.homeTimeScore = 36;
  });
  return list;
}

export const drivers = buildDrivers();

// ---------------------------------------------------------------------------
// Vehicles
// ---------------------------------------------------------------------------
const VEHICLE_TYPES = ["Tractor (Sleeper)", "Tractor (Day cab)", "Reefer unit", "Flatbed tractor"];

function makeVehicle(rng: () => number, code: string): Vehicle {
  const base = pick(rng, REGIONS);
  const mileage = randInt(rng, 80_000, 720_000);
  const faults = randInt(rng, 0, 3);
  const mpg = round(5.8 + rng() * 2.2, 1);
  const risk = round(
    Math.min(98, mileage / 9000 + faults * 12 + (rng() < 0.2 ? 18 : 0)),
  );
  return {
    id: code,
    vehicleCode: code,
    vehicleType: pick(rng, VEHICLE_TYPES),
    status: pick(rng, ["available", "in_service", "in_service", "maintenance"]),
    homeBase: base.name,
    lat: base.lat + (rng() - 0.5) * 1.2,
    lng: base.lng + (rng() - 0.5) * 1.2,
    mileage,
    engineHours: randInt(rng, 3_000, 22_000),
    fuelEfficiencyMpg: mpg,
    maintenanceRiskScore: risk,
    faultCount: faults,
    nextServiceDue: daysFromNow(randInt(rng, -6, 60)),
  };
}

function buildVehicles(): Vehicle[] {
  const rng = mulberry32(7441205);
  const list: Vehicle[] = [];
  const wpg = cityByName("Winnipeg");

  // Hero: T-441 — down (the disruption trigger).
  const t441 = makeVehicle(rng, "T-441");
  t441.vehicleType = "Tractor (Sleeper)";
  t441.status = "down";
  t441.homeBase = "Winnipeg";
  t441.lat = wpg.lat;
  t441.lng = wpg.lng;
  t441.mileage = 612_400;
  t441.engineHours = 19_850;
  t441.faultCount = 3;
  t441.fuelEfficiencyMpg = 6.1;
  t441.maintenanceRiskScore = 91;
  t441.nextServiceDue = daysFromNow(-3);
  list.push(t441);

  // Hero: T-205 — available backup tractor used by Option C.
  const t205 = makeVehicle(rng, "T-205");
  t205.vehicleType = "Tractor (Day cab)";
  t205.status = "available";
  t205.homeBase = "Winnipeg";
  t205.lat = wpg.lat - 0.2;
  t205.lng = wpg.lng + 0.3;
  t205.maintenanceRiskScore = 22;
  t205.faultCount = 0;
  list.push(t205);

  let n = 100;
  while (list.length < 25) {
    if (n === 205 || n === 441) {
      n++;
      continue;
    }
    list.push(makeVehicle(rng, `T-${n}`));
    n++;
  }
  return list;
}

export const vehicles = buildVehicles();

// ---------------------------------------------------------------------------
// Loads
// ---------------------------------------------------------------------------
const CUSTOMERS = ["Prairie Foods Co.", "Maple Retail Group", "NorthStar Automotive", "Lakeside Cold Chain", "Summit Industrial", "Cascade Grocers", "Ironwood Manufacturing", "Great Lakes Distribution"];
const PRIORITIES: Load["priority"][] = ["low", "standard", "standard", "high", "critical"];

function makeLoad(
  rng: () => number,
  code: string,
  status: LoadStatus,
  opts?: Partial<Load>,
): Load {
  let o = pick(rng, REGIONS);
  let d = pick(rng, REGIONS);
  while (d.name === o.name) d = pick(rng, REGIONS);
  if (opts?.originCity) o = cityByName(opts.originCity);
  if (opts?.destinationCity) d = cityByName(opts.destinationCity);

  const miles = round(haversineMiles(o, d) * 1.18); // road factor over great-circle
  const mpg = 6.6;
  const fuel = round(miles / mpg, 1);
  const co2 = round(fuel * EMISSIONS_FACTOR_KG_PER_GALLON);
  const cost = round(miles * AVG_COST_PER_MILE);
  const revenue = round(miles * AVG_REVENUE_PER_MILE);

  return {
    id: code,
    loadCode: code,
    customerName: pick(rng, CUSTOMERS),
    originCity: o.name,
    originLat: o.lat,
    originLng: o.lng,
    destinationCity: d.name,
    destinationLat: d.lat,
    destinationLng: d.lng,
    cargoType: pick(rng, CARGO_TYPES),
    weightLbs: randInt(rng, 8_000, 44_000),
    priority: pick(rng, PRIORITIES),
    status,
    assignedDriverCode: null,
    assignedVehicleCode: null,
    routeMiles: miles,
    fuelGallons: fuel,
    co2Kg: co2,
    cost,
    expectedRevenue: revenue,
    deliveryDeadline: daysFromNow(randInt(rng, 0, 6)),
    ...opts,
  };
}

function buildLoads(): Load[] {
  const rng = mulberry32(10291042);
  const list: Load[] = [];

  // Hero at-risk loads tied to T-441 / Maya (D-014).
  list.push(
    makeLoad(rng, "L-1029", "at_risk", {
      customerName: "Prairie Foods Co.",
      originCity: "Winnipeg",
      destinationCity: "Toronto",
      cargoType: "Refrigerated",
      priority: "critical",
      assignedDriverCode: "D-014",
      assignedVehicleCode: "T-441",
      deliveryDeadline: daysFromNow(1),
    }),
  );
  list.push(
    makeLoad(rng, "L-1042", "at_risk", {
      customerName: "Prairie Foods Co.",
      originCity: "Winnipeg",
      destinationCity: "Minneapolis",
      cargoType: "Time-sensitive",
      priority: "high",
      assignedDriverCode: "D-014",
      assignedVehicleCode: "T-441",
      deliveryDeadline: daysFromNow(1),
    }),
  );

  // Distribution of remaining statuses to ~60 loads total.
  const plan: [LoadStatus, number][] = [
    ["completed", 20],
    ["active", 17],
    ["planned", 9],
    ["delayed", 4],
    ["at_risk", 3],
    ["pending_approval", 3],
    ["cancelled", 2],
  ];
  let n = 1000;
  const freeDrivers = drivers.filter((d) => d.driverCode !== "D-014");
  const freeVehicles = vehicles.filter(
    (v) => v.vehicleCode !== "T-441" && v.status !== "down",
  );
  for (const [status, count] of plan) {
    for (let i = 0; i < count; i++) {
      while (n === 1029 || n === 1042) n++;
      const code = `L-${n}`;
      const load = makeLoad(rng, code, status);
      if (status !== "completed" && status !== "cancelled") {
        load.assignedDriverCode = pick(rng, freeDrivers).driverCode;
        load.assignedVehicleCode = pick(rng, freeVehicles).vehicleCode;
      }
      list.push(load);
      n++;
    }
  }
  return list;
}

export const loads = buildLoads();

// ---------------------------------------------------------------------------
// Disruptions (narrative-controlled)
// ---------------------------------------------------------------------------
export const disruptions: Disruption[] = [
  {
    id: "DSR-441",
    disruptionCode: "DSR-441",
    disruptionType: "VEHICLE_DOWN",
    severity: "critical",
    title: "Vehicle T-441 down — 2 loads at risk",
    description:
      "Tractor T-441 reported a coolant-system fault and is incapacitated in Winnipeg. Loads L-1029 (Prairie Foods, refrigerated) and L-1042 (time-sensitive) are now uncovered with same-day deadlines.",
    constraintCategory: "equipment",
    impactedLoadCodes: ["L-1029", "L-1042"],
    impactedDriverCode: "D-014",
    impactedVehicleCode: "T-441",
    status: "active",
    detectedAt: minutesAgo(12),
  },
  {
    id: "DSR-318",
    disruptionCode: "DSR-318",
    disruptionType: "WEATHER_RISK",
    severity: "high",
    title: "Winter storm advisory — Calgary corridor",
    description:
      "Open-Meteo flags freezing rain on the TransCanada near Calgary over the next 8 hours; 4 active routes cross the affected segment.",
    constraintCategory: "travel_time",
    impactedLoadCodes: [],
    impactedDriverCode: null,
    impactedVehicleCode: null,
    status: "active",
    detectedAt: minutesAgo(38),
  },
  {
    id: "DSR-204",
    disruptionCode: "DSR-204",
    disruptionType: "DRIVER_UNAVAILABLE",
    severity: "medium",
    title: "Driver called out sick — Regina hub",
    description:
      "A scheduled driver is unavailable for tomorrow's Regina → Saskatoon dedicated run; coverage needed.",
    constraintCategory: "workforce",
    impactedLoadCodes: [],
    impactedDriverCode: null,
    impactedVehicleCode: null,
    status: "active",
    detectedAt: minutesAgo(66),
  },
  {
    id: "DSR-150",
    disruptionCode: "DSR-150",
    disruptionType: "CLIENT_CANCELLED",
    severity: "medium",
    title: "Client cancelled load — Maple Retail",
    description:
      "Maple Retail Group cancelled a Toronto → Detroit retail load; freed capacity can be re-deployed.",
    constraintCategory: "demand",
    impactedLoadCodes: [],
    impactedDriverCode: null,
    impactedVehicleCode: null,
    status: "active",
    detectedAt: minutesAgo(95),
  },
  {
    id: "DSR-127",
    disruptionCode: "DSR-127",
    disruptionType: "ROAD_INCIDENT",
    severity: "high",
    title: "Collision closure — I-94 near Minneapolis",
    description:
      "Multi-vehicle incident closing two lanes; expect 45–70 min delay for loads routed through the corridor.",
    constraintCategory: "travel_time",
    impactedLoadCodes: [],
    impactedDriverCode: null,
    impactedVehicleCode: null,
    status: "active",
    detectedAt: minutesAgo(140),
  },
  {
    id: "DSR-101",
    disruptionCode: "DSR-101",
    disruptionType: "DEMAND_SPIKE",
    severity: "low",
    title: "Demand spike — Chicago grocery",
    description:
      "Cascade Grocers requested two additional same-week loads out of Chicago.",
    constraintCategory: "demand",
    impactedLoadCodes: [],
    impactedDriverCode: null,
    impactedVehicleCode: null,
    status: "investigating",
    detectedAt: minutesAgo(190),
  },
];

// ---------------------------------------------------------------------------
// Lookups + KPI aggregation
// ---------------------------------------------------------------------------
export const getDriver = (code: string) =>
  drivers.find((d) => d.driverCode === code);
export const getVehicle = (code: string) =>
  vehicles.find((v) => v.vehicleCode === code);
export const getLoad = (code: string) => loads.find((l) => l.loadCode === code);

export const getActiveDisruptions = () =>
  disruptions
    .filter((d) => d.status !== "resolved")
    .sort((a, b) => severityRank(b.severity) - severityRank(a.severity));

function severityRank(s: Disruption["severity"]) {
  return { low: 0, medium: 1, high: 2, critical: 3 }[s];
}

export const getRetentionAlerts = () =>
  drivers
    .filter((d) => d.retentionRiskLevel === "high" || d.retentionRiskLevel === "critical")
    .sort((a, b) => b.retentionRiskScore - a.retentionRiskScore);

const IN_FLIGHT: LoadStatus[] = ["planned", "active", "delayed", "at_risk"];

export function getKpis(): Kpis {
  const inFlight = loads.filter((l) => IN_FLIGHT.includes(l.status));
  const atRisk = loads.filter((l) => l.status === "at_risk");
  const delayed = loads.filter((l) => l.status === "delayed");

  const inFlightCost = inFlight.reduce((s, l) => s + l.cost, 0);
  const inFlightMiles = inFlight.reduce((s, l) => s + l.routeMiles, 0);

  const projectedSavingsAnnual = round(inFlightCost * 0.12 * 52);
  const fuelSavedGallons = round((inFlightMiles * MILES_REDUCTION_TARGET) / 6.6);
  const co2ReducedKg = round(fuelSavedGallons * EMISSIONS_FACTOR_KG_PER_GALLON);

  const onTimeForecastPct = round(
    Math.max(88, 97.5 - atRisk.length * 0.7 - delayed.length * 0.35),
    1,
  );

  const usable = vehicles.filter((v) => v.status !== "down");
  const inUse = vehicles.filter((v) => v.status === "in_service");
  const fleetUtilizationPct = round((inUse.length / usable.length) * 100, 1);

  return {
    activeLoads: inFlight.length,
    atRiskLoads: atRisk.length,
    onTimeForecastPct,
    projectedSavingsAnnual,
    fuelSavedGallons,
    co2ReducedKg,
    retentionAlerts: getRetentionAlerts().length,
    fleetUtilizationPct,
  };
}
