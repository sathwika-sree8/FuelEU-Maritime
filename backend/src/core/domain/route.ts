export interface Route {
  id: number;
  routeId: string;
  year: number;
  ghgIntensity: number; // gCO₂e/MJ
  isBaseline: boolean;
  vesselType?: string;
  fuelType?: string;
  fuelConsumption?: number; // t
  distance?: number; // km
  totalEmissions?: number; // t
}

export interface RouteFilters {
  vesselType?: string;
  fuelType?: string;
  year?: number;
}

export interface ComparisonResult {
  routeId: string;
  baselineGhgIntensity: number;
  comparisonGhgIntensity: number;
  percentDiff: number;
  compliant: boolean;
}

export const TARGET_GHG_INTENSITY = 89.3368; // 2% below 91.16 gCO₂e/MJ
