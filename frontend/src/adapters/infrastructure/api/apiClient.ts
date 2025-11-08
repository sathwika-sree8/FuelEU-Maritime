import axios from 'axios';
import type { RoutesApiPort } from '../../../core/ports/outbound';
import type { ComparisonApiPort } from '../../../core/ports/outbound';
import type { BankingApiPort } from '../../../core/ports/outbound';
import type { PoolingApiPort } from '../../../core/ports/outbound';
import type { Route, RouteFilters } from '../../../core/domain/route';
import type { ComparisonResult } from '../../../core/domain/comparison';
import type { ComplianceBanking, BankingAction } from '../../../core/domain/compliance';
import type { Pool, CreatePoolRequest, PoolMember } from '../../../core/domain/pool';

const BASE_URL = 'http://localhost:3000'; // Adjust as needed

export class ApiClient implements RoutesApiPort, ComparisonApiPort, BankingApiPort, PoolingApiPort {
  private readonly axiosInstance = axios.create({
    baseURL: BASE_URL,
  });

  // Routes
  async fetchRoutes(filters?: RouteFilters): Promise<Route[]> {
    const params = filters ? new URLSearchParams(filters as any).toString() : '';
    const response = await this.axiosInstance.get(`/routes?${params}`);
    return response.data;
  }

  async setBaseline(routeId: string): Promise<void> {
    await this.axiosInstance.post(`/routes/${routeId}/baseline`);
  }

  // Comparison
  async fetchComparison(): Promise<ComparisonResult[]> {
    const response = await this.axiosInstance.get('/routes/comparison');
    return response.data;
  }

  // Banking
  async fetchComplianceBanking(year: number): Promise<ComplianceBanking> {
    const response = await this.axiosInstance.get(`/compliance/cb?year=${year}`);
    return response.data;
  }

  async bankSurplus(action: BankingAction): Promise<void> {
    await this.axiosInstance.post('/banking/bank', action);
  }

  async applyBanked(action: BankingAction): Promise<void> {
    await this.axiosInstance.post('/banking/apply', action);
  }

  // Pooling
  async fetchAdjustedCb(year: number): Promise<PoolMember[]> {
    const response = await this.axiosInstance.get(`/compliance/adjusted-cb?year=${year}`);
    return response.data;
  }

  async createPool(request: CreatePoolRequest): Promise<Pool> {
    const response = await this.axiosInstance.post('/pools', request);
    return response.data;
  }
}
