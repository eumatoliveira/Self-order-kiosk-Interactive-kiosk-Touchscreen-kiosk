import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useOrderStore } from '@store/orderStore';
import { useCartStore } from '@store/cartStore';
import { Button } from '@components/Button/Button';
import { motion } from 'framer-motion';

type PaymentMethod = 'card' | 'cash' | 'mobile' | null;

export const Payment: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const confirmOrder = useOrderStore(state => state.confirmOrder);
  const clearCart = useCartStore(state => state.clearCart);
  const total = useCartStore(state => state.getTotal());
  
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>(null);
  const [processing, setProcessing] = useState(false);
  
  const paymentMethods = [
    { id: 'card' as PaymentMethod, name: t('payment.card'), icon: '💳' },
    { id: 'cash' as PaymentMethod, name: t('payment.cash'), icon: '💵' },
    { id: 'mobile' as PaymentMethod, name: t('payment.mobile'), icon: '📱' },
  ];
  
  const handleConfirmPayment = async () => {
    if (!selectedMethod) return;
    
    setProcessing(true);
    
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    confirmOrder();
    clearCart();
    navigate('/confirmation');
  };
  
  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark flex items-center justify-center px-6 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-2xl w-full"
      >
        <h1 className="font-display font-bold text-4xl mb-2 text-center text-text-light dark:text-text-dark">
          {t('payment.title')} <span className="text-primary">{t('payment.titleHighlight')}</span>
        </h1>
        <p className="text-center text-text-light dark:text-text-dark opacity-60 text-lg mb-12">
          Total: <span className="text-primary font-bold text-2xl">${total.toFixed(2)}</span>
        </p>
        
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          {paymentMethods.map(method => (
            <motion.button
              key={method.id}
              onClick={() => setSelectedMethod(method.id)}
              className={`p-8 rounded-2xl shadow-soft transition-all duration-300 ${
                selectedMethod === method.id
                  ? 'bg-primary text-white shadow-glow scale-105'
                  : 'bg-surface-light dark:bg-surface-dark text-text-light dark:text-text-dark hover:shadow-lg'
              }`}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="text-5xl mb-4">{method.icon}</div>
              <div className="font-display font-bold text-lg">{method.name}</div>
            </motion.button>
          ))}
        </div>
        
        <div className="space-y-4">
          <Button
            onClick={handleConfirmPayment}
            variant="primary"
            size="lg"
            fullWidth
            disabled={!selectedMethod || processing}
            icon={processing ? undefined : <span className="material-icons-round">check_circle</span>}
          >
            {processing ? (
              <div className="flex items-center gap-3">
                <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                <span>{t('payment.processing')}</span>
              </div>
            ) : (
              t('payment.confirmOrder')
            )}
          </Button>
          
          <Button
            onClick={() => navigate('/cart')}
            variant="outline"
            size="md"
            fullWidth
            disabled={processing}
          >
            {t('common.back')}
          </Button>
        </div>
      </motion.div>
    </div>
  );
};
