import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useCartStore } from '@store/cartStore';
import { KioskHeader } from '@components/Header/KioskHeader';
import { Button } from '@components/Button/Button';
import { motion } from 'framer-motion';

export const Cart: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { items, removeItem, updateQuantity, getSubtotal, getTax, getTotal } = useCartStore();
  
  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background-light dark:bg-background-dark">
        <KioskHeader />
        <div className="flex flex-col items-center justify-center py-20 px-6">
          <div className="text-8xl mb-6">🛒</div>
          <h2 className="font-display font-bold text-3xl mb-3 text-text-light dark:text-text-dark">
            {t('cart.empty')}
          </h2>
          <Button onClick={() => navigate('/menu')} variant="primary" size="lg">
            {t('cart.continueShopping')}
          </Button>
        </div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark pb-32">
      <KioskHeader />
      
      <div className="max-w-6xl mx-auto px-6 py-8">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="font-display font-bold text-4xl mb-8 text-text-light dark:text-text-dark">
            {t('cart.title')} <span className="text-primary">{t('cart.titleHighlight')}</span>
          </h1>
        </motion.div>
        
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-surface-light dark:bg-surface-dark rounded-xl p-4 shadow-soft flex gap-4"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-24 h-24 object-cover rounded-lg"
                />
                
                <div className="flex-1">
                  <h3 className="font-display font-bold text-lg text-text-light dark:text-text-dark">
                    {item.name}
                  </h3>
                  
                  {item.customizations && (
                    <div className="text-sm text-text-light dark:text-text-dark opacity-60 mt-1">
                      {item.customizations.size && <span>Size: {item.customizations.size}</span>}
                      {item.customizations.extras && item.customizations.extras.length > 0 && (
                        <div>Extras: {item.customizations.extras.join(', ')}</div>
                      )}
                      {item.customizations.removed && item.customizations.removed.length > 0 && (
                        <div>No: {item.customizations.removed.join(', ')}</div>
                      )}
                    </div>
                  )}
                  
                  <div className="flex items-center gap-4 mt-3">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
                      >
                        <span className="material-icons-round text-sm">remove</span>
                      </button>
                      <span className="font-bold text-text-light dark:text-text-dark w-8 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
                      >
                        <span className="material-icons-round text-sm">add</span>
                      </button>
                    </div>
                    
                    <span className="text-primary font-bold text-xl">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                </div>
                
                <button
                  onClick={() => removeItem(item.id)}
                  className="text-red-500 hover:text-red-700 transition-colors"
                >
                  <span className="material-icons-round">delete</span>
                </button>
              </motion.div>
            ))}
          </div>
          
          {/* Order Summary */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-1"
          >
            <div className="bg-surface-light dark:bg-surface-dark rounded-xl p-6 shadow-soft sticky top-24">
              <h2 className="font-display font-bold text-2xl mb-6 text-text-light dark:text-text-dark">
                Order Summary
              </h2>
              
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-text-light dark:text-text-dark">
                  <span>{t('cart.subtotal')}</span>
                  <span className="font-medium">${getSubtotal().toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-text-light dark:text-text-dark">
                  <span>{t('cart.tax')}</span>
                  <span className="font-medium">${getTax().toFixed(2)}</span>
                </div>
                <div className="border-t border-gray-200 dark:border-gray-700 pt-3">
                  <div className="flex justify-between text-text-light dark:text-text-dark">
                    <span className="font-bold text-lg">{t('cart.total')}</span>
                    <span className="font-bold text-2xl text-primary">${getTotal().toFixed(2)}</span>
                  </div>
                </div>
              </div>
              
              <div className="space-y-3">
                <Button
                  onClick={() => navigate('/payment')}
                  variant="primary"
                  size="lg"
                  fullWidth
                  icon={<span className="material-icons-round">arrow_forward</span>}
                >
                  {t('cart.checkout')}
                </Button>
                
                <Button
                  onClick={() => navigate('/menu')}
                  variant="outline"
                  size="md"
                  fullWidth
                >
                  {t('cart.continueShopping')}
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
