import { create } from 'zustand';

type OrderType = 'dine-in' | 'takeout' | null;
type OrderStatus = 'idle' | 'building' | 'payment' | 'confirmed';

interface OrderStore {
  orderType: OrderType;
  orderNumber: string | null;
  status: OrderStatus;
  confirmedAt: Date | null;
  
  setOrderType: (type: OrderType) => void;
  setStatus: (status: OrderStatus) => void;
  confirmOrder: () => void;
  resetOrder: () => void;
  generateOrderNumber: () => string;
}

export const useOrderStore = create<OrderStore>((set, get) => ({
  orderType: null,
  orderNumber: null,
  status: 'idle',
  confirmedAt: null,
  
  setOrderType: (type) => set({ 
    orderType: type,
    status: 'building'
  }),
  
  setStatus: (status) => set({ status }),
  
  confirmOrder: () => {
    const orderNumber = get().generateOrderNumber();
    set({ 
      orderNumber,
      status: 'confirmed',
      confirmedAt: new Date()
    });
  },
  
  resetOrder: () => set({ 
    orderType: null,
    orderNumber: null,
    status: 'idle',
    confirmedAt: null
  }),
  
  generateOrderNumber: () => {
    const random = Math.floor(Math.random() * 9000) + 1000;
    return `#${random}`;
  },
}));
