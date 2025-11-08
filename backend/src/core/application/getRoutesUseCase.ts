import { RouteRepository } from '../../adapters/outbound/postgres/routeRepository';
import { Route, RouteFilters } from '../domain/route';

export class GetRoutesUseCase {
  private routeRepository: RouteRepository;

  constructor(routeRepository: RouteRepository) {
    this.routeRepository = routeRepository;
  }

  async getRoutes(filters?: RouteFilters): Promise<Route[]> {
    return this.routeRepository.findAll(filters);
  }

  async setBaseline(routeId: string): Promise<void> {
    return this.routeRepository.setBaseline(routeId);
  }
}
