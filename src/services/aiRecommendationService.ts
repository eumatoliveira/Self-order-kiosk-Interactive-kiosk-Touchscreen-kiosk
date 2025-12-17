import { Product, Combo } from './productService';
import { CartItem } from '../store/cartStore';
import productsData from '../data/products.json';

class AIRecommendationService {
  private combos: Combo[];
  
  constructor() {
    this.combos = productsData.combos as Combo[];
  }
  
  /**
   * Suggests a combo when user adds a burger
   */
  suggestCombo(productId: string): Combo | null {
    // Rule: If adding a burger, suggest relevant combo
    const combo = this.combos.find(c => c.productIds.includes(productId));
    return combo || null;
  }
  
  /**
   * Suggests upsell items based on cart contents
   */
  suggestUpsell(cartItems: CartItem[]): Product | null {
    const cartTotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const hasDesert = cartItems.some(item => 
      productsData.products.find(p => p.id === item.productId && p.category === 'desserts')
    );
    const hasDrink = cartItems.some(item =>
      productsData.products.find(p => p.id === item.productId && p.category === 'drinks')
    );
    
    // Rule 1: If cart total < $10 and no dessert, suggest dessert
    if (cartTotal < 10 && !hasDesert) {
      return productsData.products.find(p => p.category === 'desserts') as Product;
    }
    
    // Rule 2: If no drink, suggest drink
    if (!hasDrink) {
      return productsData.products.find(p => p.category === 'drinks') as Product;
    }
    
    return null;
  }
  
  /**
   * Get popular items based on time of day
   */
  getPopularItems(hour?: number): Product[] {
    const currentHour = hour ?? new Date().getHours();
    
    // Breakfast items before 11 AM
    if (currentHour < 11) {
      return productsData.products.filter(p => p.category === 'breakfast') as Product[];
    }
    
    // Best sellers for lunch/dinner
    return productsData.products.filter(p => p.badges.includes('bestSeller')) as Product[];
  }
  
  /**
   * Get recommendation reason for display
   */
  getRecommendationReason(type: 'combo' | 'upsell' | 'popular'): string {
    switch (type) {
      case 'combo':
        return 'Complete your meal and save!';
      case 'upsell':
        return 'Customers also love';
      case 'popular':
        return 'Popular right now';
      default:
        return '';
    }
  }
}

export const aiRecommendationService = new AIRecommendationService();
