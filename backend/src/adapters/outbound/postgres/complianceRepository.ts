import { PrismaClient } from '@prisma/client';
import type { ShipCompliance, BankEntry, BankingAction } from '../../../core/domain/compliance';

export class ComplianceRepository {
  constructor(private readonly prisma: PrismaClient) {}

  async saveCompliance(compliance: ShipCompliance): Promise<void> {
    await this.prisma.shipCompliance.upsert({
      where: {
        shipId_year: {
          shipId: compliance.shipId,
          year: compliance.year,
        },
      },
      update: {
        cbGco2eq: compliance.cbGco2eq,
      },
      create: {
        shipId: compliance.shipId,
        year: compliance.year,
        cbGco2eq: compliance.cbGco2eq,
      },
    });
  }

  async getCompliance(shipId: string, year: number): Promise<ShipCompliance | null> {
    const compliance = await this.prisma.shipCompliance.findUnique({
      where: {
        shipId_year: {
          shipId,
          year,
        },
      },
    });

    return compliance;
  }

  async bankSurplus(action: BankingAction): Promise<void> {
    await this.prisma.bankEntry.create({
      data: {
        shipId: action.shipId,
        year: action.year,
        amountGco2eq: action.amount,
      },
    });
  }

  async getBankedAmount(shipId: string, year: number): Promise<number> {
    const entries = await this.prisma.bankEntry.findMany({
      where: {
        shipId,
        year,
      },
    });

    return entries.reduce((sum: number, entry: BankEntry) => sum + entry.amountGco2eq, 0);
  }

  async applyBanked(action: BankingAction): Promise<void> {
    // This would update the bank entries to mark as applied
    // For simplicity, we'll just create a negative entry
    await this.prisma.bankEntry.create({
      data: {
        shipId: action.shipId,
        year: action.year,
        amountGco2eq: -action.amount,
      },
    });
  }
}
