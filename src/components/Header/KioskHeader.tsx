import { FC } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useCartStore } from '@store/cartStore';

export const KioskHeader: FC = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const itemCount = useCartStore(state => state.getItemCount());
  const total = useCartStore(state => state.getTotal());
  
  return (
    <header className="w-full bg-surface-light dark:bg-surface-dark shadow-sm sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div 
          onClick={() => navigate('/')}
          className="cursor-pointer hover:opacity-80 transition-opacity"
        >
          <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
            <span className="text-2xl">🍔</span>
          </div>
        </div>
        
        {/* Cart Summary */}
        <button
          onClick={() => navigate('/cart')}
          className={`flex items-center gap-3 px-6 py-3 rounded-full font-bold transition-colors shadow-md ${
            itemCount > 0 
              ? 'bg-secondary hover:bg-yellow-500 text-black' 
              : 'bg-gray-100 hover:bg-gray-200 text-gray-500 dark:bg-surface-dark dark:text-text-dark'
          }`}
        >
          <span className="material-icons-round">shopping_cart</span>
          <span>{itemCount} {itemCount === 1 ? t('common.item') : t('common.items')}</span>
          <span className="text-lg">${total.toFixed(2)}</span>
        </button>
      </div>
    </header>
  );
};
