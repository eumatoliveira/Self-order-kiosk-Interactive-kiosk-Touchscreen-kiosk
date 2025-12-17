import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { KioskHeader } from '@components/Header/KioskHeader';
import { productService, Product } from '@services/productService';
import { motion } from 'framer-motion';

const categories = ['all', 'burgers', 'chicken', 'sides', 'drinks', 'desserts', 'breakfast'];

export const Menu: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    loadProducts();
  }, [selectedCategory]);
  
  const loadProducts = async () => {
    setLoading(true);
    const data = await productService.getProductsByCategory(selectedCategory);
    setProducts(data);
    setLoading(false);
  };
  
  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark">
      <KioskHeader />
      
      <div className="max-w-7xl mx-auto px-6 py-8">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="font-display font-bold text-4xl mb-2 text-text-light dark:text-text-dark">
            {t('menu.title')} <span className="text-primary">{t('menu.titleHighlight')}</span>
          </h1>
          <p className="text-text-light dark:text-text-dark opacity-60 text-lg mb-8">
            Browse our delicious menu
          </p>
        </motion.div>
        
        {/* Categories */}
        <div className="flex gap-3 mb-8 overflow-x-auto pb-2">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-3 rounded-full font-medium transition-all whitespace-nowrap ${
                selectedCategory === category
                  ? 'bg-primary text-white shadow-glow'
                  : 'bg-surface-light dark:bg-surface-dark text-text-light dark:text-text-dark hover:bg-gray-100 dark:hover:bg-gray-800'
              }`}
            >
              {t(`menu.categories.${category}`)}
            </button>
          ))}
        </div>
        
        {/* Products Grid */}
        {loading ? (
          <div className="text-center py-20">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent"></div>
          </div>
        ) : (
          <motion.div 
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => navigate(`/product/${product.id}`)}
                className="bg-surface-light dark:bg-surface-dark rounded-xl overflow-hidden shadow-soft hover:shadow-glow transition-all duration-300 cursor-pointer group"
              >
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  {product.badges.includes('bestSeller') && (
                    <div className="absolute top-3 right-3 bg-secondary text-black px-3 py-1 rounded-full text-sm font-bold shadow-lg">
                      {t('menu.bestSeller')}
                    </div>
                  )}
                  {product.badges.includes('new') && (
                    <div className="absolute top-3 right-3 bg-primary text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
                      {t('menu.new')}
                    </div>
                  )}
                </div>
                
                <div className="p-4">
                  <h3 className="font-display font-bold text-lg mb-2 text-text-light dark:text-text-dark">
                    {product.name}
                  </h3>
                  <p className="text-text-light dark:text-text-dark opacity-60 text-sm mb-3 line-clamp-2">
                    {product.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-primary font-bold text-xl">
                      ${product.price.toFixed(2)}
                    </span>
                    <button className="bg-primary hover:bg-red-700 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2">
                      <span className="material-icons-round text-sm">add</span>
                      Add
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
};
