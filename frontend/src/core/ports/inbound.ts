import type { Route, RouteFilters } from '../domain/route';
import type { ComparisonResult } from '../domain/comparison';
import type { ComplianceBanking, BankingAction } from '../domain/compliance';
import type { Pool, CreatePoolRequest, PoolMember } from '../domain/pool';

export interface RoutesPort {
  getRoutes(filters?: RouteFilters): Promise<Route[]>;
  setBaseline(routeId: string): Promise<void>;
}

export interface ComparisonPort {
  getComparison(): Promise<ComparisonResult[]>;
}

export interface BankingPort {
  getComplianceBanking(year: number): Promise<ComplianceBanking>;
  bankSurplus(action: BankingAction): Promise<void>;
  applyBanked(action: BankingAction): Promise<void>;
}

export interface PoolingPort {
  getAdjustedCb(year: number): Promise<PoolMember[]>;
  createPool(request: CreatePoolRequest): Promise<Pool>;
}
