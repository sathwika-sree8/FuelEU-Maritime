import type { PoolingPort } from '../ports/inbound';
import type { PoolingApiPort } from '../ports/outbound';
import type { Pool, CreatePoolRequest, PoolMember } from '../domain/pool';

export class PoolingUseCase implements PoolingPort {
  private readonly poolingApi: PoolingApiPort;

  constructor(poolingApi: PoolingApiPort) {
    this.poolingApi = poolingApi;
  }

  async getAdjustedCb(year: number): Promise<PoolMember[]> {
    return this.poolingApi.fetchAdjustedCb(year);
  }

  async createPool(request: CreatePoolRequest): Promise<Pool> {
    return this.poolingApi.createPool(request);
  }
}
