export interface Rate {
  id: number;
  type: string;
  name: string;
  buy: number;
  sell: number;
  currency?: string;
  lastUpdated: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface ApiResponse {
  rates: Rate[];
  lastUpdated: Date | null;
  timestamp: Date;
}