import type { ComparisonPort } from '../ports/inbound';
import type { ComparisonApiPort } from '../ports/outbound';
import type { ComparisonResult } from '../domain/comparison';

export class GetComparisonUseCase implements ComparisonPort {
  private readonly comparisonApi: ComparisonApiPort;

  constructor(comparisonApi: ComparisonApiPort) {
    this.comparisonApi = comparisonApi;
  }

  async getComparison(): Promise<ComparisonResult[]> {
    return this.comparisonApi.fetchComparison();
  }
}
