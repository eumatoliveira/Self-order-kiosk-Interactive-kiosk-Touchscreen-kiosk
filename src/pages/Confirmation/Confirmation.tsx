import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useOrderStore } from '@store/orderStore';
import { Button } from '@components/Button/Button';
import { motion } from 'framer-motion';

export const Confirmation: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { orderNumber, resetOrder } = useOrderStore();
  
  useEffect(() => {
    // Auto-reset after 30 seconds
    const timer = setTimeout(() => {
      handleNewOrder();
    }, 30000);
    
    return () => clearTimeout(timer);
  }, []);
  
  const handleNewOrder = () => {
    resetOrder();
    navigate('/');
  };
  
  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark flex items-center justify-center px-6 py-12">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-2xl w-full text-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring' }}
          className="w-32 h-32 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-8"
        >
          <span className="material-icons-round text-white text-6xl">check_circle</span>
        </motion.div>
        
        <h1 className="font-display font-bold text-5xl mb-4 text-text-light dark:text-text-dark">
          {t('confirmation.title')} <span className="text-primary">{t('confirmation.titleHighlight')}</span>
        </h1>
        
        <p className="text-text-light dark:text-text-dark opacity-60 text-xl mb-8">
          {t('confirmation.thankYou')}
        </p>
        
        <div className="bg-surface-light dark:bg-surface-dark rounded-2xl p-8 shadow-soft mb-8">
          <div className="text-text-light dark:text-text-dark opacity-60 mb-2">
            {t('confirmation.orderNumber')}
          </div>
          <div className="text-6xl font-display font-bold text-primary mb-6">
            {orderNumber}
          </div>
          
          <div className="flex items-center justify-center gap-3 text-text-light dark:text-text-dark">
            <span className="material-icons-round text-secondary">schedule</span>
            <span className="text-lg">
              {t('confirmation.estimatedTime')}: <span className="font-bold">8-10</span> {t('confirmation.minutes')}
            </span>
          </div>
        </div>
        
        <Button
          onClick={handleNewOrder}
          variant="primary"
          size="lg"
          icon={<span className="material-icons-round">refresh</span>}
        >
          {t('confirmation.newOrder')}
        </Button>
        
        <p className="text-text-light dark:text-text-dark opacity-40 text-sm mt-6">
          This screen will reset automatically in 30 seconds
        </p>
      </motion.div>
    </div>
  );
};
