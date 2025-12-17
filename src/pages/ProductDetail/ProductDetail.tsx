import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useCartStore } from '@store/cartStore';
import { productService, Product } from '@services/productService';
import { KioskHeader } from '@components/Header/KioskHeader';
import { Button } from '@components/Button/Button';
import { aiRecommendationService } from '@services/aiRecommendationService';
import { motion } from 'framer-motion';

export const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const addItem = useCartStore(state => state.addItem);
  
  const [product, setProduct] = useState<Product | null>(null);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedExtras, setSelectedExtras] = useState<string[]>([]);
  const [removedIngredients, setRemovedIngredients] = useState<string[]>([]);
  const [quantity, setQuantity] = useState(1);
  const [showComboSuggestion, setShowComboSuggestion] = useState(false);
  
  useEffect(() => {
    if (id) {
      loadProduct(id);
    }
  }, [id]);
  
  const loadProduct = async (productId: string) => {
    const data = await productService.getProductById(productId);
    if (data) {
      setProduct(data);
      setSelectedSize(data.customizations.sizes[0]?.id || '');
      
      // Check for combo suggestion
      const combo = aiRecommendationService.suggestCombo(productId);
      if (combo) {
        setShowComboSuggestion(true);
      }
    }
  };
  
  const calculatePrice = (): number => {
    if (!product) return 0;
    
    const sizeModifier = product.customizations.sizes.find(s => s.id === selectedSize)?.priceModifier || 0;
    const extrasPrice = selectedExtras.reduce((sum, extraId) => {
      const extra = product.customizations.extras.find(e => e.id === extraId);
      return sum + (extra?.price || 0);
    }, 0);
    
    return (product.price + sizeModifier + extrasPrice) * quantity;
  };
  
  const handleAddToCart = () => {
    if (!product) return;
    
    addItem({
      id: `${product.id}-${Date.now()}`,
      productId: product.id,
      name: product.name,
      price: calculatePrice() / quantity,
      quantity,
      image: product.image,
      customizations: {
        size: selectedSize,
        extras: selectedExtras,
        removed: removedIngredients,
      },
    });
    
    navigate('/cart');
  };
  
  const toggleExtra = (extraId: string) => {
    setSelectedExtras(prev =>
      prev.includes(extraId)
        ? prev.filter(id => id !== extraId)
        : [...prev, extraId]
    );
  };
  
  const toggleRemoved = (ingredient: string) => {
    setRemovedIngredients(prev =>
      prev.includes(ingredient)
        ? prev.filter(i => i !== ingredient)
        : [...prev, ingredient]
    );
  };
  
  if (!product) {
    return (
      <div className="min-h-screen bg-background-light dark:bg-background-dark flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent"></div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark">
      <KioskHeader />
      
      <div className="max-w-4xl mx-auto px-6 py-8">
        <button
          onClick={() => navigate('/menu')}
          className="flex items-center gap-2 text-text-light dark:text-text-dark opacity-60 hover:opacity-100 transition-opacity mb-6"
        >
          <span className="material-icons-round">arrow_back</span>
          <span>{t('common.back')}</span>
        </button>
        
        <div className="grid md:grid-cols-2 gap-8">
          {/* Product Image */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-96 object-cover rounded-2xl shadow-lg"
            />
          </motion.div>
          
          {/* Product Details */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div>
              <h1 className="font-display font-bold text-3xl mb-2 text-text-light dark:text-text-dark">
                {product.name}
              </h1>
              <p className="text-text-light dark:text-text-dark opacity-60">
                {product.description}
              </p>
            </div>
            
            {/* Size Selection */}
            {product.customizations.sizes.length > 1 && (
              <div>
                <h3 className="font-bold text-lg mb-3 text-text-light dark:text-text-dark">
                  {t('product.size')}
                </h3>
                <div className="flex gap-3">
                  {product.customizations.sizes.map(size => (
                    <button
                      key={size.id}
                      onClick={() => setSelectedSize(size.id)}
                      className={`px-6 py-3 rounded-lg font-medium transition-all ${
                        selectedSize === size.id
                          ? 'bg-primary text-white'
                          : 'bg-surface-light dark:bg-surface-dark text-text-light dark:text-text-dark border border-gray-200 dark:border-gray-700'
                      }`}
                    >
                      {size.name}
                      {size.priceModifier !== 0 && (
                        <span className="text-sm ml-1">
                          (+${size.priceModifier.toFixed(2)})
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}
            
            {/* Extras */}
            {product.customizations.extras.length > 0 && (
              <div>
                <h3 className="font-bold text-lg mb-3 text-text-light dark:text-text-dark">
                  {t('product.extras')}
                </h3>
                <div className="space-y-2">
                  {product.customizations.extras.map(extra => (
                    <label
                      key={extra.id}
                      className="flex items-center justify-between p-3 bg-surface-light dark:bg-surface-dark rounded-lg cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={selectedExtras.includes(extra.id)}
                          onChange={() => toggleExtra(extra.id)}
                          className="w-5 h-5 accent-primary"
                        />
                        <span className="text-text-light dark:text-text-dark">{extra.name}</span>
                      </div>
                      <span className="text-primary font-medium">+${extra.price.toFixed(2)}</span>
                    </label>
                  ))}
                </div>
              </div>
            )}
            
            {/* Remove Ingredients */}
            {product.customizations.removable.length > 0 && (
              <div>
                <h3 className="font-bold text-lg mb-3 text-text-light dark:text-text-dark">
                  {t('product.remove')}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {product.customizations.removable.map(ingredient => (
                    <button
                      key={ingredient}
                      onClick={() => toggleRemoved(ingredient)}
                      className={`px-4 py-2 rounded-lg font-medium transition-all ${
                        removedIngredients.includes(ingredient)
                          ? 'bg-red-500 text-white'
                          : 'bg-surface-light dark:bg-surface-dark text-text-light dark:text-text-dark border border-gray-200 dark:border-gray-700'
                      }`}
                    >
                      {ingredient}
                    </button>
                  ))}
                </div>
              </div>
            )}
            
            {/* Quantity */}
            <div>
              <h3 className="font-bold text-lg mb-3 text-text-light dark:text-text-dark">
                {t('product.quantity')}
              </h3>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-12 h-12 rounded-full bg-surface-light dark:bg-surface-dark border border-gray-200 dark:border-gray-700 flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                >
                  <span className="material-icons-round">remove</span>
                </button>
                <span className="text-2xl font-bold text-text-light dark:text-text-dark w-12 text-center">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-12 h-12 rounded-full bg-surface-light dark:bg-surface-dark border border-gray-200 dark:border-gray-700 flex items-center justify-center hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                >
                  <span className="material-icons-round">add</span>
                </button>
              </div>
            </div>
            
            {/* Add to Cart Button */}
            <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between mb-4">
                <span className="text-text-light dark:text-text-dark opacity-60">{t('product.total')}</span>
                <span className="text-3xl font-bold text-primary">${calculatePrice().toFixed(2)}</span>
              </div>
              <Button
                onClick={handleAddToCart}
                variant="primary"
                size="lg"
                fullWidth
                icon={<span className="material-icons-round">shopping_cart</span>}
              >
                {t('product.addToCart')}
              </Button>
            </div>
          </motion.div>
        </div>
        
        {/* AI Combo Suggestion */}
        {showComboSuggestion && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 bg-gradient-to-r from-primary to-red-600 text-white p-6 rounded-2xl shadow-glow"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-display font-bold text-xl mb-2">
                  {t('ai.comboSuggestion')} 🎯
                </h3>
                <p className="opacity-90">Complete your meal and save $1.08!</p>
              </div>
              <button className="bg-white text-primary px-6 py-3 rounded-lg font-bold hover:bg-gray-100 transition-colors">
                {t('ai.addCombo')}
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};
