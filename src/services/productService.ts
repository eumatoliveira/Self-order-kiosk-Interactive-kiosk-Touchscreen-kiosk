import productsData from '../data/products.json';

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  description: string;
  badges: string[];
  customizations: {
    sizes: Array<{ id: string; name: string; priceModifier: number }>;
    extras: Array<{ id: string; name: string; price: number }>;
    removable: string[];
  };
}

export interface Combo {
  id: string;
  name: string;
  productIds: string[];
  price: number;
  savings: number;
}

class ProductService {
  private products: Product[];
  private combos: Combo[];
  
  constructor() {
    this.products = productsData.products as Product[];
    this.combos = productsData.combos as Combo[];
  }
  
  async getAllProducts(): Promise<Product[]> {
    // Simulate network delay
    await this.delay(200);
    return this.products;
  }
  
  async getProductsByCategory(category: string): Promise<Product[]> {
    await this.delay(200);
    if (category === 'all') return this.products;
    return this.products.filter(p => p.category === category);
  }
  
  async getProductById(id: string): Promise<Product | undefined> {
    await this.delay(100);
    return this.products.find(p => p.id === id);
  }
  
  async getComboById(id: string): Promise<Combo | undefined> {
    await this.delay(100);
    return this.combos.find(c => c.id === id);
  }
  
  getAllCombos(): Combo[] {
    return this.combos;
  }
  
  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

export const productService = new ProductService();
