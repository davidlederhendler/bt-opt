export type RoleId =
  | "executive"
  | "dispatcher"
  | "driver_manager"
  | "maintenance"
  | "analyst";

export type ConstraintCategory =
  | "demand"
  | "travel_time"
  | "workforce"
  | "equipment";

export type Severity = "low" | "medium" | "high" | "critical";
export type RiskLevel = "low" | "medium" | "high" | "critical";

export type LoadStatus =
  | "planned"
  | "active"
  | "delayed"
  | "at_risk"
  | "completed"
  | "cancelled"
  | "pending_approval";

export type DisruptionType =
  | "DRIVER_UNAVAILABLE"
  | "VEHICLE_DOWN"
  | "CLIENT_CANCELLED"
  | "ROAD_INCIDENT"
  | "WEATHER_RISK"
  | "EQUIPMENT_SHORTAGE"
  | "DEMAND_SPIKE";

export interface Driver {
  id: string;
  driverCode: string;
  fullName: string;
  region: string;
  status: "active" | "available" | "resting" | "off_duty";
  licenseClass: string;
  yearsExperience: number;
  homeBase: string;
  lat: number;
  lng: number;
  hoursRemaining: number;
  preferenceScore: number; // 0-100
  satisfactionScore: number; // 0-100
  retentionRiskScore: number; // 0-100
  retentionRiskLevel: RiskLevel;
  preferredRouteType: string;
  preferredFreightType: string;
  homeTimeScore: number; // 0-100 (higher = more home time)
  scheduleVolatilityScore: number; // 0-100 (higher = more volatile)
  compPressureScore: number; // 0-100 (higher = more pressure)
}

export interface Vehicle {
  id: string;
  vehicleCode: string;
  vehicleType: string;
  status: "available" | "in_service" | "maintenance" | "down";
  homeBase: string;
  lat: number;
  lng: number;
  mileage: number;
  engineHours: number;
  fuelEfficiencyMpg: number;
  maintenanceRiskScore: number;
  faultCount: number;
  nextServiceDue: string;
}

export interface Load {
  id: string;
  loadCode: string;
  customerName: string;
  originCity: string;
  originLat: number;
  originLng: number;
  destinationCity: string;
  destinationLat: number;
  destinationLng: number;
  cargoType: string;
  weightLbs: number;
  priority: "low" | "standard" | "high" | "critical";
  status: LoadStatus;
  assignedDriverCode: string | null;
  assignedVehicleCode: string | null;
  routeMiles: number;
  fuelGallons: number;
  co2Kg: number;
  cost: number;
  expectedRevenue: number;
  deliveryDeadline: string;
}

export interface Disruption {
  id: string;
  disruptionCode: string;
  disruptionType: DisruptionType;
  severity: Severity;
  title: string;
  description: string;
  constraintCategory: ConstraintCategory;
  impactedLoadCodes: string[];
  impactedDriverCode: string | null;
  impactedVehicleCode: string | null;
  status: "active" | "investigating" | "resolved";
  detectedAt: string;
}

export interface Kpis {
  activeLoads: number;
  atRiskLoads: number;
  onTimeForecastPct: number;
  projectedSavingsAnnual: number;
  fuelSavedGallons: number;
  co2ReducedKg: number;
  retentionAlerts: number;
  fleetUtilizationPct: number;
}
