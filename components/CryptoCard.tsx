import React, { useRef, useState } from 'react';
import type { CryptoData, RowDensity } from '../types';
import { CryptoRow } from './CryptoRow';

// Satisfy TypeScript for libraries loaded from CDN
declare const htmlToImage: any;

interface CryptoCardProps {
  data: CryptoData[];
  title: string;
  footerText: string;
  logoSrc: string | null;
}

export const CryptoCard: React.FC<CryptoCardProps> = ({ data, title, footerText, logoSrc }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isCopied, setIsCopied] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const today = new Date().toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  const getDensity = (count: number): RowDensity => {
    if (count <= 6) return 'normal';
    if (count <= 9) return 'compact';
    return 'super-compact';
  };

  const density = getDensity(data.length);

  const handleCopy = async () => {
    if (!cardRef.current) return;
    const node = cardRef.current;

    try {
      const width = node.offsetWidth;
      const dataUrl = await htmlToImage.toPng(node, { 
          width: width,
          height: width,
          backgroundColor: '#1c1917', // Match body background color
          quality: 1, 
          pixelRatio: 2 // Higher quality for retina displays
      });
      const blob = await (await fetch(dataUrl)).blob();

      // Use the Clipboard API to copy the image
      await navigator.clipboard.write([
        new ClipboardItem({ 'image/png': blob })
      ]);
      
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000); // Reset after 2 seconds

    } catch (err) {
      console.error('Ошибка при копировании изображения:', err);
      alert('Не удалось скопировать изображение. Попробуйте снова.');
    }
  };

  const handleSave = async () => {
    if (!cardRef.current || isSaving) return;
    
    const node = cardRef.current;
    setIsSaving(true);
    try {
      const width = node.offsetWidth;
      const dataUrl = await htmlToImage.toPng(node, {
        width: width,
        height: width,
        backgroundColor: '#1c1917',
        quality: 1,
        pixelRatio: 2,
      });

      const blob = await (await fetch(dataUrl)).blob();
      const filename = `vavilon-courses-${new Date().toISOString().slice(0, 10)}.png`;
      const file = new File([blob], filename, { type: 'image/png' });

      // Use Web Share API if available (especially for mobile)
      if (navigator.share && navigator.canShare({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: 'Биржевые курсы криптовалют',
          text: 'Актуальные курсы криптовалют.'
        });
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 2000);
      } else {
        // Fallback for desktop or browsers that don't support sharing files
        const objectUrl = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = objectUrl;
        link.download = filename;
        document.body.appendChild(link); // Append to body for compatibility
        link.click();
        document.body.removeChild(link); // Clean up
        URL.revokeObjectURL(objectUrl); // Release memory

        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 2000);
      }
    } catch (err) {
        // navigator.share can throw an AbortError if the user closes the share sheet.
        // We shouldn't treat this as a failure.
        if (err instanceof Error && err.name === 'AbortError') {
            console.log('User cancelled the share action.');
        } else {
            console.error('Ошибка при сохранении или отправке изображения:', err);
            alert('Не удалось обработать изображение. Попробуйте снова.');
        }
    } finally {
      setIsSaving(false);
    }
  };

  const buttonDisabled = isCopied || isSaving || saveSuccess;

  return (
    <div className="w-full max-w-md">
        <div 
            ref={cardRef} 
            className="bg-[#2a2522] backdrop-blur-xl rounded-2xl shadow-2xl p-6 border border-amber-800/60 aspect-square flex flex-col"
        >
            {logoSrc && (
                <div className="flex justify-center">
                    <img src={logoSrc} alt="Логотип" className="max-h-24 object-contain" />
                </div>
            )}
            <div className="flex justify-between items-center pt-4 pb-4 border-b border-amber-800/60">
                <h1 className="font-bold text-amber-100 font-heading text-[20px]">{title}</h1>
                <span className="text-amber-400 text-[14px]">{today}</span>
            </div>
            <div className="space-y-2 my-auto">
                {data.map((crypto) => (
                <CryptoRow
                    key={crypto.name + crypto.symbol}
                    name={crypto.name}
                    symbol={crypto.symbol}
                    price={crypto.price}
                    change24h={crypto.change24h}
                    change24hValue={crypto.change24hValue}
                    currency={crypto.currency}
                    density={density}
                />
                ))}
            </div>
            <div className="text-center pt-4 border-t border-amber-800/60">
                <p className="text-amber-500 text-[12px]">{footerText}</p>
            </div>
        </div>
        <div className="mt-6 flex items-center space-x-4">
            <button
                onClick={handleCopy}
                disabled={buttonDisabled}
                className={`w-full font-bold py-3 px-4 rounded-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-stone-900 focus:ring-amber-500 text-white disabled:opacity-50 disabled:cursor-not-allowed ${
                    isCopied 
                    ? 'bg-emerald-600' 
                    : 'bg-amber-600 hover:bg-amber-700'
                }`}
            >
                {isCopied ? 'Скопировано!' : 'Копировать PNG'}
            </button>
            <button
                onClick={handleSave}
                disabled={buttonDisabled}
                className={`w-full font-bold py-3 px-4 rounded-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-stone-900 focus:ring-stone-500 text-white disabled:opacity-50 disabled:cursor-not-allowed ${
                    isSaving ? 'bg-blue-600' : (saveSuccess ? 'bg-emerald-600' : 'bg-stone-600 hover:bg-stone-700')
                }`}
            >
                {isSaving ? 'Сохранение...' : (saveSuccess ? 'Сохранено!' : 'Сохранить PNG')}
            </button>
        </div>
    </div>
  );
};