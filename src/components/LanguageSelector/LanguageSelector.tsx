import React from 'react';
import { useTranslation } from 'react-i18next';
import { useUIStore } from '@store/uiStore';

const languages = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'pt', name: 'Português', flag: '🇧🇷' },
  { code: 'es', name: 'Español', flag: '🇪🇸' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
  { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
];

export const LanguageSelector: React.FC = () => {
  const { i18n } = useTranslation();
  const { isLanguageModalOpen, closeLanguageModal } = useUIStore();
  
  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
    closeLanguageModal();
  };
  
  if (!isLanguageModalOpen) return null;
  
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 animate-fade-in">
      <div className="bg-surface-light dark:bg-surface-dark rounded-2xl p-8 max-w-md w-full mx-4 shadow-2xl animate-slide-up">
        <h2 className="text-2xl font-display font-bold mb-6 text-text-light dark:text-text-dark">
          Select Language
        </h2>
        
        <div className="space-y-3">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => changeLanguage(lang.code)}
              className={`w-full flex items-center gap-4 p-4 rounded-xl transition-all duration-200 ${
                i18n.language === lang.code
                  ? 'bg-primary text-white shadow-glow'
                  : 'bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-text-light dark:text-text-dark'
              }`}
            >
              <span className="text-3xl">{lang.flag}</span>
              <span className="text-lg font-medium flex-1 text-left">{lang.name}</span>
              {i18n.language === lang.code && (
                <span className="material-icons-round">check_circle</span>
              )}
            </button>
          ))}
        </div>
        
        <button
          onClick={closeLanguageModal}
          className="mt-6 w-full py-3 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 rounded-xl font-medium text-text-light dark:text-text-dark transition-colors"
        >
          Close
        </button>
      </div>
    </div>
  );
};
