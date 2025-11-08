import { PrismaClient } from '@prisma/client';
import type { Pool, PoolEntity, PoolMemberEntity } from '../../../core/domain/pool';

export class PoolRepository {
  constructor(private readonly prisma: PrismaClient) {}

  async createPool(pool: Pool, year: number): Promise<PoolEntity> {
    const createdPool = await this.prisma.pool.create({
      data: {
        year,
        members: {
          create: pool.members.map(member => ({
            shipId: member.shipId,
            cbBefore: member.adjustedCbBefore,
            cbAfter: member.adjustedCbAfter,
          })),
        },
      },
      include: {
        members: true,
      },
    });

    return createdPool as PoolEntity;
  }

  async getPools(year: number): Promise<PoolEntity[]> {
    const pools = await this.prisma.pool.findMany({
      where: { year },
      include: {
        members: true,
      },
    });

    return pools as PoolEntity[];
  }

  async getAdjustedCb(year: number): Promise<Record<string, number>> {
    // This would compute adjusted CB for all ships
    // For now, return mock data
    return {
      'ship-1': 1000,
      'ship-2': -500,
      'ship-3': 200,
      'ship-4': -300,
      'ship-5': 150,
    };
  }
}
