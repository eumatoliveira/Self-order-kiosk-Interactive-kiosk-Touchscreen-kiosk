import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Button } from '@components/Button/Button';
import { KioskFooter } from '@components/Footer/KioskFooter';
import { motion } from 'framer-motion';

export const Welcome: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  
  return (
    <div className="bg-background-light dark:bg-background-dark text-text-light dark:text-text-dark font-body min-h-screen flex flex-col justify-between overflow-hidden relative selection:bg-secondary selection:text-black">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-secondary opacity-10 dark:opacity-5 rounded-bl-full -mr-16 -mt-16 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-primary opacity-5 dark:opacity-10 rounded-tr-full -ml-20 -mb-20 pointer-events-none"></div>
      
      {/* Status bar */}
      <div className="w-full h-12 flex justify-between items-center px-6 pt-2 z-20">
        <span className="text-sm font-medium opacity-60">{new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}</span>
        <div className="flex space-x-2 opacity-60">
          <span className="material-icons-round text-sm">signal_cellular_alt</span>
          <span className="material-icons-round text-sm">wifi</span>
          <span className="material-icons-round text-sm">battery_full</span>
        </div>
      </div>
      
      {/* Main content */}
      <main className="flex-grow flex flex-col items-center justify-center px-6 relative z-10 w-full max-w-md mx-auto">
        <motion.div 
          className="mb-10 text-center"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="w-24 h-24 mx-auto mb-6 bg-surface-light dark:bg-surface-dark rounded-full shadow-soft flex items-center justify-center p-4">
            <div className="text-5xl">🍔</div>
          </div>
          
          <h1 className="font-display font-bold text-4xl text-text-light dark:text-text-dark mb-2 tracking-tight leading-tight">
            {t('welcome.title')} <span className="text-primary">{t('welcome.titleHighlight')}</span>
          </h1>
          <p className="text-text-light dark:text-text-dark opacity-60 text-lg font-medium">
            {t('welcome.subtitle')}
          </p>
        </motion.div>
        
        {/* Floating burger image */}
        <motion.div 
          className="relative w-full h-64 mb-10 flex items-center justify-center"
          animate={{ y: [-5, 5, -5] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="absolute inset-0 bg-secondary opacity-20 dark:opacity-10 rounded-full blur-3xl transform scale-75"></div>
          <img 
            alt="Big Mac Burger" 
            className="relative z-10 h-64 w-auto object-contain drop-shadow-2xl transform hover:scale-105 transition-transform duration-300" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBsfW6uKU9dhg9iM40TyJ1mZXSiMPlY0uCnQGVJNts6k96Ufsz1yRcWYcTk8C2L1m-WuXpyUrdYRK-zAopKTjW9-CN7uy1Jgx2552v0d35-B4LHaiwGKDUV_PHIFItVdwJJgkj1yMKvT7t6uYszlmPht7uReckuX-1h6Z-K1R10C4hzPFw2IPPAFMVYB3EGy8EfDZrXBEtU08z38vSxd4HOwUH6hP70viIqamiJ9UZJ0XPEobJlPJOB3QottAKYAYXrzm_Ema1hFXA" 
          />
          <motion.div 
            className="absolute -right-2 top-10 bg-white dark:bg-surface-dark px-4 py-2 rounded-full shadow-lg z-20 flex items-center space-x-2"
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <span className="material-icons-round text-secondary text-base">star</span>
            <span className="font-bold text-sm text-text-light dark:text-text-dark">{t('menu.bestSeller')}</span>
          </motion.div>
        </motion.div>
        
        {/* Action buttons */}
        <motion.div 
          className="w-full space-y-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <Button
            onClick={() => navigate('/order-type')}
            variant="primary"
            size="lg"
            fullWidth
            icon={<span className="material-icons-round">arrow_forward</span>}
          >
            {t('welcome.startOrder')}
          </Button>
          
          <div className="grid grid-cols-2 gap-4">
            <button className="bg-surface-light dark:bg-surface-dark border border-gray-200 dark:border-gray-700 hover:border-secondary dark:hover:border-secondary text-text-light dark:text-text-dark font-medium py-4 rounded-xl shadow-sm transition-colors flex flex-col items-center justify-center gap-2">
              <span className="material-icons-round text-secondary text-2xl">loyalty</span>
              <span className="text-sm">{t('welcome.redeemDeal')}</span>
            </button>
            
            <button className="bg-surface-light dark:bg-surface-dark border border-gray-200 dark:border-gray-700 hover:border-secondary dark:hover:border-secondary text-text-light dark:text-text-dark font-medium py-4 rounded-xl shadow-sm transition-colors flex flex-col items-center justify-center gap-2">
              <span className="material-icons-round text-secondary text-2xl">history</span>
              <span className="text-sm">{t('welcome.recentOrder')}</span>
            </button>
          </div>
        </motion.div>
      </main>
      
      <KioskFooter />
    </div>
  );
};
