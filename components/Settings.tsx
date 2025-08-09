import React, { useRef } from 'react';

interface SettingsProps {
    title: string;
    onTitleChange: (newTitle: string) => void;
    footerText: string;
    onFooterChange: (newFooter: string) => void;
    onLogoUpload: (logoSrc: string) => void;
}

export const Settings: React.FC<SettingsProps> = ({ title, onTitleChange, footerText, onFooterChange, onLogoUpload }) => {
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleLogoChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                if (typeof e.target?.result === 'string') {
                    onLogoUpload(e.target.result);
                }
            };
            reader.readAsDataURL(file);
        }
    };

    const handleLogoButtonClick = () => {
        fileInputRef.current?.click();
    };

    return (
        <div className="w-full max-w-md mt-8 space-y-6">
            <div>
                <h2 className="block text-xl font-bold text-amber-100 mb-3 font-heading">
                    Настройки шаблона
                </h2>
                <div className="space-y-4 p-4 bg-stone-800/30 border border-stone-700 rounded-lg">
                    <div>
                        <label htmlFor="title-input" className="block text-sm font-medium text-amber-300 mb-1">
                            Заголовок
                        </label>
                        <input
                            type="text"
                            id="title-input"
                            value={title}
                            onChange={(e) => onTitleChange(e.target.value)}
                            className="w-full p-2 bg-stone-800/60 border border-stone-600 rounded-lg text-amber-100 focus:ring-1 focus:ring-amber-500 focus:border-amber-500 transition-all"
                        />
                    </div>
                    <div>
                        <label htmlFor="footer-input" className="block text-sm font-medium text-amber-300 mb-1">
                            Подпись
                        </label>
                        <input
                            type="text"
                            id="footer-input"
                            value={footerText}
                            onChange={(e) => onFooterChange(e.target.value)}
                            className="w-full p-2 bg-stone-800/60 border border-stone-600 rounded-lg text-amber-100 focus:ring-1 focus:ring-amber-500 focus:border-amber-500 transition-all"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-amber-300 mb-1">
                            Логотип
                        </label>
                        <input
                            type="file"
                            ref={fileInputRef}
                            onChange={handleLogoChange}
                            accept="image/png, image/jpeg, image/svg+xml"
                            className="hidden"
                        />
                        <button
                            onClick={handleLogoButtonClick}
                            className="w-full bg-stone-600 hover:bg-stone-700 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-stone-900 focus:ring-stone-500"
                        >
                            Выбрать файл...
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
