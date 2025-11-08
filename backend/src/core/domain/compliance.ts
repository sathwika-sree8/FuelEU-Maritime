export interface ComplianceBanking {
  cbBefore: number;
  applied: number;
  cbAfter: number;
}

export interface BankingAction {
  shipId: string;
  year: number;
  amount: number;
}

export interface ShipCompliance {
  id: number;
  shipId: string;
  year: number;
  cbGco2eq: number;
}

export interface BankEntry {
  id: number;
  shipId: string;
  year: number;
  amountGco2eq: number;
}
