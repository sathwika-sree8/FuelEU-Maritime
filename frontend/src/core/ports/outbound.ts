import type { Route, RouteFilters } from '../domain/route';
import type { ComparisonResult } from '../domain/comparison';
import type { ComplianceBanking, BankingAction } from '../domain/compliance';
import type { Pool, CreatePoolRequest, PoolMember } from '../domain/pool';

export interface RoutesApiPort {
  fetchRoutes(filters?: RouteFilters): Promise<Route[]>;
  setBaseline(routeId: string): Promise<void>;
}

export interface ComparisonApiPort {
  fetchComparison(): Promise<ComparisonResult[]>;
}

export interface BankingApiPort {
  fetchComplianceBanking(year: number): Promise<ComplianceBanking>;
  bankSurplus(action: BankingAction): Promise<void>;
  applyBanked(action: BankingAction): Promise<void>;
}

export interface PoolingApiPort {
  fetchAdjustedCb(year: number): Promise<PoolMember[]>;
  createPool(request: CreatePoolRequest): Promise<Pool>;
}
