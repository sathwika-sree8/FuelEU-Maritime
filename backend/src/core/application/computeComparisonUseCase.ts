import type { Route, ComparisonResult } from '../domain/route';

const TARGET_GHG_INTENSITY = 89.3368; // 2% below 91.16 gCO₂e/MJ

export class ComputeComparisonUseCase {
  execute(routes: Route[]): ComparisonResult[] {
    const baseline = routes.find(r => r.isBaseline);
    if (!baseline) {
      throw new Error('No baseline route found');
    }

    return routes
      .filter(r => !r.isBaseline)
      .map(route => {
        const percentDiff = ((route.ghgIntensity - baseline.ghgIntensity) / baseline.ghgIntensity) * 100;
        const compliant = route.ghgIntensity <= TARGET_GHG_INTENSITY;

        return {
          routeId: route.routeId,
          baselineGhgIntensity: baseline.ghgIntensity,
          comparisonGhgIntensity: route.ghgIntensity,
          percentDiff,
          compliant
        };
      });
  }
}
