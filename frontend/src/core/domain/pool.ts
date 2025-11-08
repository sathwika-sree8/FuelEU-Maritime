export interface PoolMember {
  shipId: string;
  adjustedCbBefore: number;
  adjustedCbAfter: number;
}

export interface Pool {
  poolId: string;
  members: PoolMember[];
  totalAdjustedCb: number;
  isValid: boolean;
}

export interface CreatePoolRequest {
  members: string[]; // shipIds
}
