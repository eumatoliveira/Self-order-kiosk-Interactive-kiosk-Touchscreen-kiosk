import { create } from 'zustand';

interface UIStore {
  isLanguageModalOpen: boolean;
  isAccessibilityPanelOpen: boolean;
  isCartOpen: boolean;
  isLoading: boolean;
  errorMessage: string | null;
  
  openLanguageModal: () => void;
  closeLanguageModal: () => void;
  toggleLanguageModal: () => void;
  
  openAccessibilityPanel: () => void;
  closeAccessibilityPanel: () => void;
  toggleAccessibilityPanel: () => void;
  
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  clearError: () => void;
}

export const useUIStore = create<UIStore>((set) => ({
  isLanguageModalOpen: false,
  isAccessibilityPanelOpen: false,
  isCartOpen: false,
  isLoading: false,
  errorMessage: null,
  
  openLanguageModal: () => set({ isLanguageModalOpen: true }),
  closeLanguageModal: () => set({ isLanguageModalOpen: false }),
  toggleLanguageModal: () => set((state) => ({ isLanguageModalOpen: !state.isLanguageModalOpen })),
  
  openAccessibilityPanel: () => set({ isAccessibilityPanelOpen: true }),
  closeAccessibilityPanel: () => set({ isAccessibilityPanelOpen: false }),
  toggleAccessibilityPanel: () => set((state) => ({ isAccessibilityPanelOpen: !state.isAccessibilityPanelOpen })),
  
  openCart: () => set({ isCartOpen: true }),
  closeCart: () => set({ isCartOpen: false }),
  toggleCart: () => set((state) => ({ isCartOpen: !state.isCartOpen })),
  
  setLoading: (loading) => set({ isLoading: loading }),
  setError: (error) => set({ errorMessage: error }),
  clearError: () => set({ errorMessage: null }),
}));
