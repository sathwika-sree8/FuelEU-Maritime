import type { Route } from '../domain/route';

const TARGET_GHG_INTENSITY = 89.3368; // 2% below 91.16 gCO₂e/MJ
const ENERGY_IN_SCOPE_FACTOR = 41000; // MJ/t

export class ComputeCBUseCase {
  execute(route: Route): number {
    if (!route.fuelConsumption) {
      throw new Error('Fuel consumption is required to compute CB');
    }

    const energyInScope = route.fuelConsumption * ENERGY_IN_SCOPE_FACTOR;
    const cb = (TARGET_GHG_INTENSITY - route.ghgIntensity) * energyInScope;

    return cb; // Positive = surplus, Negative = deficit
  }
}
