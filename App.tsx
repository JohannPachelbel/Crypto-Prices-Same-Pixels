import React, { useState } from 'react';
import { CryptoCard } from './components/CryptoCard';
import { DataInput } from './components/DataInput';
import { Settings } from './components/Settings';
import type { CryptoData } from './types';

const App: React.FC = () => {
  const [data, setData] = useState<CryptoData[]>([]);
  const [title, setTitle] = useState('Биржевые курсы криптовалют');
  const [footerText, setFooterText] = useState('VAVILON. Надёжный обменник');
  const [logoSrc, setLogoSrc] = useState<string | null>(null);

  return (
    <main className="min-h-screen w-full flex flex-col lg:flex-row items-center lg:items-start justify-center p-4 gap-8">
      {/* Control Panel */}
      <div className="w-full max-w-md">
        <DataInput onDataUpdate={setData} />
        <Settings
          title={title}
          onTitleChange={setTitle}
          footerText={footerText}
          onFooterChange={setFooterText}
          onLogoUpload={setLogoSrc}
        />
      </div>

      {/* Preview Card */}
      <div className="w-full max-w-md">
        {data.length > 0 ? (
          <CryptoCard 
            data={data}
            title={title}
            footerText={footerText}
            logoSrc={logoSrc}
          />
        ) : (
          <div className="bg-[#2a2522] rounded-2xl shadow-2xl p-8 w-full max-w-md border border-amber-800/60 text-center mt-8 lg:mt-0 aspect-square flex flex-col justify-center">
            <p className="text-amber-300">
              Предпросмотр появится здесь.
            </p>
            <p className="text-amber-400/70 mt-2 text-sm">
              Вставьте данные в поле слева и нажмите 'Визуализировать'. Используйте настройки, чтобы добавить логотип или изменить заголовок.
            </p>
          </div>
        )}
      </div>
    </main>
  );
};

export default App;
