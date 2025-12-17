import React from 'react';
import { useTranslation } from 'react-i18next';
import { useUIStore } from '@store/uiStore';

export const KioskFooter: React.FC = () => {
  const { t } = useTranslation();
  const { openLanguageModal, toggleAccessibilityPanel } = useUIStore();
  
  return (
    <footer className="w-full px-6 py-6 pb-10 z-10">
      <div className="flex items-center justify-between max-w-7xl mx-auto">
        <button 
          onClick={openLanguageModal}
          className="flex items-center space-x-2 text-text-light dark:text-text-dark opacity-60 hover:opacity-100 transition-opacity p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-surface-dark"
        >
          <span className="material-icons-round text-xl">language</span>
          <span className="font-medium text-sm">{t('welcome.language')}</span>
        </button>
        
        <button 
          onClick={toggleAccessibilityPanel}
          aria-label={t('welcome.accessibility')}
          className="w-10 h-10 rounded-full bg-surface-light dark:bg-surface-dark shadow-sm flex items-center justify-center text-primary border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
        >
          <span className="material-icons-round text-2xl">accessibility_new</span>
        </button>
      </div>
      
      <div className="w-1/3 h-1 bg-gray-300 dark:bg-gray-600 rounded-full mx-auto mt-6"></div>
    </footer>
  );
};
