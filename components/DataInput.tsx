import React, { useState } from 'react';
import type { CryptoData } from '../types';

interface DataInputProps {
  onDataUpdate: (data: CryptoData[]) => void;
}

export const DataInput: React.FC<DataInputProps> = ({ onDataUpdate }) => {
  const [text, setText] = useState('');

  const parseData = () => {
    if (!text.trim()) {
      onDataUpdate([]);
      return;
    }

    const lines = text.trim().split('\n');
    const headerPattern = /НАЗВАНИЕ/i;

    // Skip the first line if it looks like a header
    const dataLines = headerPattern.test(lines[0]) ? lines.slice(1) : lines;

    const parsedData = dataLines
      .map((line): CryptoData | null => {
        // Split by comma for CSV format, now expecting 5 parts
        const parts = line.split(',');
        if (parts.length < 5) return null;

        const [nameStr, symbolStr, priceStr, changeValueStr, changePercentStr] = parts;
        
        const price = parseFloat(priceStr.replace(',', '.').replace(/[^\d.-]/g, ''));
        const change24hValue = parseFloat(changeValueStr.replace(',', '.').replace(/[^\d.+-]/g, ''));
        const change24h = parseFloat(changePercentStr.replace('%', '').replace(',', '.').replace(/[^\d.+-]/g, ''));

        const name = nameStr.trim();
        const symbol = symbolStr.trim();

        if (!name || !symbol || isNaN(price) || isNaN(change24hValue) || isNaN(change24h)) {
          return null;
        }
        
        // Detect currency: if "RUB" is in the name, it's RUB. Otherwise, USD.
        const currency: 'USD' | 'RUB' = name.toUpperCase().includes('RUB') ? 'RUB' : 'USD';
        
        return { name, symbol, price, change24h, change24hValue, currency };
      })
      .filter((item): item is CryptoData => item !== null);

    onDataUpdate(parsedData);
  };

  return (
    <div className="w-full max-w-md mb-8">
      <label htmlFor="data-input" className="block text-xl font-bold text-amber-100 mb-3 font-heading">
        Вставьте данные из таблицы
      </label>
      <textarea
        id="data-input"
        className="w-full h-40 p-3 bg-stone-800/60 border border-stone-600 rounded-lg text-amber-100 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all duration-200"
        placeholder={
`НАЗВАНИЕ,ТИКЕР,СТОИМОСТЬ,ИЗМЕНЕНИЕ ЗА ДЕНЬ в стоимости (+/-),ИЗМЕНЕНИЕ ЗА ДЕНЬ в % (+/-)
USDT/RUB,USDT,₽79.98,+0.01,+0.01%
Bitcoin,BTC,116854.73,-34.95,-0.03%...`}
        value={text}
        onChange={(e) => setText(e.target.value)}
        aria-label="Поле для ввода данных таблицы"
      />
      <button
        onClick={parseData}
        className="mt-4 w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-3 px-4 rounded-lg transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-stone-900 focus:ring-amber-500"
      >
        Визуализировать
      </button>
    </div>
  );
};