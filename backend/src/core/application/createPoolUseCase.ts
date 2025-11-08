import type { CreatePoolRequest, Pool, PoolMember } from '../domain/pool';

export class CreatePoolUseCase {
  execute(request: CreatePoolRequest, adjustedCbs: Record<string, number>): Pool {
    const members: PoolMember[] = request.members.map(shipId => ({
      shipId,
      adjustedCbBefore: adjustedCbs[shipId] || 0,
      adjustedCbAfter: 0
    }));

    const totalAdjustedCb = members.reduce((sum, member) => sum + member.adjustedCbBefore, 0);

    if (totalAdjustedCb < 0) {
      throw new Error('Pool cannot have negative total adjusted CB');
    }

    // Sort members by CB descending (surplus first)
    members.sort((a, b) => b.adjustedCbBefore - a.adjustedCbBefore);

    // Greedy allocation: transfer surplus to deficits
    let surplus = 0;
    let deficit = 0;

    for (const member of members) {
      if (member.adjustedCbBefore > 0) {
        surplus += member.adjustedCbBefore;
      } else {
        deficit += Math.abs(member.adjustedCbBefore);
      }
    }

    // Allocate surplus to deficits
    let remainingSurplus = surplus;
    for (const member of members) {
      if (member.adjustedCbBefore < 0) {
        const allocation = Math.min(remainingSurplus, Math.abs(member.adjustedCbBefore));
        member.adjustedCbAfter = member.adjustedCbBefore + allocation;
        remainingSurplus -= allocation;
      } else {
        member.adjustedCbAfter = member.adjustedCbBefore - (surplus - remainingSurplus);
      }
    }

    // Validate rules
    for (const member of members) {
      if (member.adjustedCbBefore < 0 && member.adjustedCbAfter > member.adjustedCbBefore) {
        throw new Error('Deficit ship cannot exit worse off');
      }
      if (member.adjustedCbBefore > 0 && member.adjustedCbAfter < 0) {
        throw new Error('Surplus ship cannot exit with deficit');
      }
    }

    return {
      poolId: `pool_${Date.now()}`,
      members,
      totalAdjustedCb,
      isValid: true
    };
  }
}
