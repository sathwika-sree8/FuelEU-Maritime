import { PrismaClient } from '@prisma/client';
import type { Route, RouteFilters } from '../../../core/domain/route';

function pick<T>(obj: any, keys: string[], fallbackKeys: string[] = []) {
  for (const k of keys) {
    if (obj[k] !== undefined) return obj[k];
  }
  for (const k of fallbackKeys) {
    if (obj[k] !== undefined) return obj[k];
  }
  return undefined;
}

export class RouteRepository {
  constructor(private readonly prisma: PrismaClient) {}

  private getDelegate() {
    // Support both prisma.route and prisma.routes depending on model name
    // and Prisma generation.
    const anyPrisma = this.prisma as any;
    const delegate = anyPrisma.route ?? anyPrisma.routes;
    if (!delegate) {
      const available = Object.keys(anyPrisma).filter((k) => !k.startsWith('$'));
      throw new Error(
        `Prisma delegate for route(s) not found. Available delegates: ${available.join(
          ', '
        )}. Check prisma/schema.prisma model name (expected 'model Route').`
      );
    }
    return delegate;
  }

  private mapRowToDomain(row: any): Route {
    return {
      id: row.id,
      routeId: pick(row, ['routeId', 'route_id']) ?? String(row.id),
      vesselType: pick(row, ['vesselType', 'vessel_type']),
      fuelType: pick(row, ['fuelType', 'fuel_type']),
      year: pick(row, ['year']),
      ghgIntensity: pick(row, ['ghgIntensity', 'ghg_intensity']),
      isBaseline: pick(row, ['isBaseline', 'is_baseline']) ?? false,
      fuelConsumption: pick(row, ['fuelConsumption', 'fuel_consumption', 'fuel_consumption_t']),
      distance: pick(row, ['distance', 'distance_km']),
      totalEmissions: pick(row, ['totalEmissions', 'total_emissions_t']),
    } as Route;
  }

  async findAll(filters?: RouteFilters): Promise<Route[]> {
    try {
      const delegate = this.getDelegate();

      const where: any = {};
      // Map filter keys to DB field names—try both camel/case forms
      if (filters?.vesselType) {
        where.OR = where.OR ?? [];
        where.OR.push({ vesselType: filters.vesselType }, { vessel_type: filters.vesselType });
      }
      if (filters?.fuelType) {
        where.OR = where.OR ?? [];
        where.OR.push({ fuelType: filters.fuelType }, { fuel_type: filters.fuelType });
      }
      if (filters?.year) {
        // numeric fields are same name usually
        where.year = filters.year;
      }

      // If where has only OR array Prisma might reject an empty OR; ensure shape is valid
      const query = Object.keys(where).length ? { where } : {};

      const rows = await delegate.findMany(query);
      return rows.map((r: any) => this.mapRowToDomain(r));
    } catch (err: any) {
      console.error('RouteRepository.findAll error:', err && (err.stack || err.message || err));
      throw err;
    }
  }

  async setBaseline(routeId: string): Promise<void> {
    try {
      const delegate = this.getDelegate();
      // Clear existing baseline(s)
      await this.prisma.$transaction([
        delegate.updateMany({ where: { isBaseline: true }, data: { isBaseline: false } }),
        // Try update by camelCase, fallback to snake_case
        delegate.updateMany({ where: { routeId }, data: { isBaseline: true } }),
        delegate.updateMany({ where: { route_id: routeId }, data: { is_baseline: true } }),
      ]);
    } catch (err: any) {
      console.error('RouteRepository.setBaseline error:', err && (err.stack || err.message || err));
      throw err;
    }
  }

  async findById(routeId: string): Promise<Route | null> {
    try {
      const delegate = this.getDelegate();
      // try both unique usages: routeId or route_id
      let row = await delegate.findUnique({ where: { routeId } }).catch(() => null);
      if (!row) row = await delegate.findFirst({ where: { route_id: routeId } }).catch(() => null);
      if (!row) return null;
      return this.mapRowToDomain(row);
    } catch (err: any) {
      console.error('RouteRepository.findById error:', err && (err.stack || err.message || err));
      throw err;
    }
  }
}
