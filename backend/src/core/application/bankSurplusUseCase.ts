import type { BankingAction } from '../domain/compliance';

export class BankSurplusUseCase {
  execute(action: BankingAction, currentCb: number): void {
    if (action.amount <= 0) {
      throw new Error('Banked amount must be positive');
    }

    if (action.amount > currentCb) {
      throw new Error('Cannot bank more than available surplus');
    }

    // Logic to bank surplus would be handled by repository
    // This use case validates the action
  }
}
