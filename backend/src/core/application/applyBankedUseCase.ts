import type { BankingAction } from '../domain/compliance';

export class ApplyBankedUseCase {
  execute(action: BankingAction, availableBanked: number): void {
    if (action.amount <= 0) {
      throw new Error('Applied amount must be positive');
    }

    if (action.amount > availableBanked) {
      throw new Error('Cannot apply more than available banked amount');
    }

    // Logic to apply banked surplus would be handled by repository
    // This use case validates the action
  }
}
