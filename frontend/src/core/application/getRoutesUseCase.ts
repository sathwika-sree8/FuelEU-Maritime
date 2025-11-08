import type { RoutesPort } from '../ports/inbound';
import type { RoutesApiPort } from '../ports/outbound';
import type { Route, RouteFilters } from '../domain/route';

export class GetRoutesUseCase implements RoutesPort {
  private readonly routesApi: RoutesApiPort;

  constructor(routesApi: RoutesApiPort) {
    this.routesApi = routesApi;
  }

  async getRoutes(filters?: RouteFilters): Promise<Route[]> {
    return this.routesApi.fetchRoutes(filters);
  }

  async setBaseline(routeId: string): Promise<void> {
    return this.routesApi.setBaseline(routeId);
  }
}
