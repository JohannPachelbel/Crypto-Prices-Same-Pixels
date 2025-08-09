import React from 'react';
import { TrendUpIcon, TrendDownIcon } from '../constants';
import type { RowDensity } from '../types';

interface CryptoRowProps {
  name: string;
  symbol?: string;
  price: number;
  change24h: number;
  change24hValue: number;
  currency?: 'USD' | 'RUB';
  density: RowDensity;
}

export const CryptoRow: React.FC<CryptoRowProps> = ({ name, symbol, price, change24h, change24hValue, currency, density }) => {
  const isPositive = change24h >= 0;
  
  const priceFormatter = new Intl.NumberFormat(currency === 'RUB' ? 'ru-RU' : 'en-US', {
    style: 'currency',
    currency: currency || 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: currency === 'RUB' || price >= 10 ? 2 : 4,
  });

  const changeValueFormatter = new Intl.NumberFormat(currency === 'RUB' ? 'ru-RU' : 'en-US', {
    style: 'currency',
    currency: currency || 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
    signDisplay: 'always', // Automatically shows '+' for positive values
  });

  const densityStyles = {
    normal: {
      container: 'p-3',
      nameText: 'text-[16px]',
      symbolText: 'text-[14px]',
      priceText: 'text-[16px]',
      changeText: 'text-[14px]',
    },
    compact: {
      container: 'p-2',
      nameText: 'text-[14px]',
      symbolText: 'text-[12px]',
      priceText: 'text-[14px]',
      changeText: 'text-[12px]',
    },
    'super-compact': {
      container: 'p-1.5',
      nameText: 'text-[12px]',
      symbolText: 'text-[10px]',
      priceText: 'text-[12px]',
      changeText: 'text-[10px]',
    },
  };

  const styles = densityStyles[density];

  return (
    <div className={`flex items-center justify-between bg-stone-500/10 rounded-lg hover:bg-stone-500/20 transition-colors duration-200 ${styles.container}`}>
      <div className="flex items-center">
        <div>
          <p className={`font-bold text-amber-100 ${styles.nameText}`}>{name}</p>
          {symbol && <p className={`text-amber-400 ${styles.symbolText}`}>{symbol}</p>}
        </div>
      </div>
      <div className="text-right">
        <p className={`font-semibold text-amber-100 ${styles.priceText}`}>{priceFormatter.format(price)}</p>
        <div className={`flex items-center justify-end font-medium ${isPositive ? 'text-emerald-400' : 'text-rose-400'} ${styles.changeText}`}>
          {isPositive ? <TrendUpIcon /> : <TrendDownIcon />}
          <span className="mr-2">{changeValueFormatter.format(change24hValue)}</span>
          <span>({isPositive ? '+' : ''}{change24h.toFixed(2)}%)</span>
        </div>
      </div>
    </div>
  );
};