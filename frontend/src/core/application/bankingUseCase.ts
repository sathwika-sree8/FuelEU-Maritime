import type { BankingPort } from '../ports/inbound';
import type { BankingApiPort } from '../ports/outbound';
import type { ComplianceBanking, BankingAction } from '../domain/compliance';

export class BankingUseCase implements BankingPort {
  private readonly bankingApi: BankingApiPort;

  constructor(bankingApi: BankingApiPort) {
    this.bankingApi = bankingApi;
  }

  async getComplianceBanking(year: number): Promise<ComplianceBanking> {
    return this.bankingApi.fetchComplianceBanking(year);
  }

  async bankSurplus(action: BankingAction): Promise<void> {
    return this.bankingApi.bankSurplus(action);
  }

  async applyBanked(action: BankingAction): Promise<void> {
    return this.bankingApi.applyBanked(action);
  }
}
