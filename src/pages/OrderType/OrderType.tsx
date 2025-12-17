import { FC } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useOrderStore } from '@store/orderStore';
import { motion } from 'framer-motion';

export const OrderType: FC = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const setOrderType = useOrderStore(state => state.setOrderType);
  
  const handleOrderType = (type: 'dine-in' | 'takeout') => {
    setOrderType(type);
    navigate('/menu');
  };
  
  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark flex flex-col items-center justify-center px-6 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl w-full"
      >
        <h1 className="text-center font-display font-bold text-4xl mb-2 text-text-light dark:text-text-dark">
          {t('orderType.title')} <span className="text-primary">{t('orderType.titleHighlight')}</span>
        </h1>
        <p className="text-center text-text-light dark:text-text-dark opacity-60 text-lg mb-12">
          Choose your dining preference
        </p>
        
        <div className="grid md:grid-cols-2 gap-6">
          <motion.button
            onClick={() => handleOrderType('dine-in')}
            className="bg-surface-light dark:bg-surface-dark p-12 rounded-2xl shadow-soft hover:shadow-glow border-2 border-transparent hover:border-primary transition-all duration-300 group"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="text-6xl mb-6">🍽️</div>
            <h2 className="font-display text-3xl font-bold mb-3 text-text-light dark:text-text-dark group-hover:text-primary transition-colors">
              {t('orderType.dineIn')}
            </h2>
            <p className="text-text-light dark:text-text-dark opacity-60 text-lg">
              {t('orderType.dineInDesc')}
            </p>
          </motion.button>
          
          <motion.button
            onClick={() => handleOrderType('takeout')}
            className="bg-surface-light dark:bg-surface-dark p-12 rounded-2xl shadow-soft hover:shadow-glow border-2 border-transparent hover:border-primary transition-all duration-300 group"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="text-6xl mb-6">🥡</div>
            <h2 className="font-display text-3xl font-bold mb-3 text-text-light dark:text-text-dark group-hover:text-primary transition-colors">
              {t('orderType.takeout')}
            </h2>
            <p className="text-text-light dark:text-text-dark opacity-60 text-lg">
              {t('orderType.takeoutDesc')}
            </p>
          </motion.button>
        </div>
        
        <div className="mt-8 text-center">
          <button
            onClick={() => navigate('/')}
            className="text-text-light dark:text-text-dark opacity-60 hover:opacity-100 transition-opacity flex items-center gap-2 mx-auto"
          >
            <span className="material-icons-round">arrow_back</span>
            <span>{t('common.back')}</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
};
