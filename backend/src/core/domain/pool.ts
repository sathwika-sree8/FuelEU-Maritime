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

export interface PoolEntity {
  id: number;
  year: number;
  members: PoolMemberEntity[];
}

export interface PoolMemberEntity {
  id: number;
  poolId: number;
  shipId: string;
  cbBefore: number;
  cbAfter: number;
}
