export type RowDensity = 'normal' | 'compact' | 'super-compact';

export interface CryptoData {
  name: string;
  symbol?: string;
  price: number;
  change24h: number; // Percentage change
  change24hValue: number; // Absolute value change
  currency?: 'USD' | 'RUB';
}
