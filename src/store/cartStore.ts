import { create } from 'zustand';

export interface CartItem {
  id: string;
  productId: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  customizations?: {
    size?: string;
    extras?: string[];
    removed?: string[];
  };
}

interface CartStore {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  updateItem: (id: string, updates: Partial<CartItem>) => void;
  clearCart: () => void;
  getTotal: () => number;
  getItemCount: () => number;
  getSubtotal: () => number;
  getTax: () => number;
}

export const useCartStore = create<CartStore>((set, get) => ({
  items: [],
  
  addItem: (item) => set((state) => {
    const existingItemIndex = state.items.findIndex(
      i => i.productId === item.productId && 
      JSON.stringify(i.customizations) === JSON.stringify(item.customizations)
    );
    
    if (existingItemIndex >= 0) {
      const newItems = [...state.items];
      newItems[existingItemIndex].quantity += item.quantity;
      return { items: newItems };
    }
    
    return { items: [...state.items, item] };
  }),
  
  removeItem: (id) => set((state) => ({
    items: state.items.filter(item => item.id !== id)
  })),
  
  updateQuantity: (id, quantity) => set((state) => ({
    items: state.items.map(item =>
      item.id === id ? { ...item, quantity: Math.max(1, quantity) } : item
    )
  })),
  
  updateItem: (id, updates) => set((state) => ({
    items: state.items.map(item =>
      item.id === id ? { ...item, ...updates } : item
    )
  })),
  
  clearCart: () => set({ items: [] }),
  
  getSubtotal: () => {
    const state = get();
    return state.items.reduce((total, item) => total + (item.price * item.quantity), 0);
  },
  
  getTax: () => {
    const subtotal = get().getSubtotal();
    return subtotal * 0.08; // 8% tax
  },
  
  getTotal: () => {
    return get().getSubtotal() + get().getTax();
  },
  
  getItemCount: () => {
    return get().items.reduce((count, item) => count + item.quantity, 0);
  },
}));
