export interface ComparisonResult {
  routeId: string;
  baselineGhgIntensity: number;
  comparisonGhgIntensity: number;
  percentDiff: number;
  compliant: boolean;
}

export const TARGET_GHG_INTENSITY = 89.3368; // 2% below 91.16 gCO₂e/MJ
