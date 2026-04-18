import { create } from 'zustand';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
  size?: string;
  color?: string;
}

interface CartState {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  getItemCount: () => number;
  getTotalPrice: () => number;
}

export const useCart = create<CartState>()(
  (set, get) => ({
    items: [],
    addItem: (item) => {
      set((state) => {
        const existingItem = state.items.find(i => i.id === item.id);
        if (existingItem) {
          return {
            items: state.items.map(i =>
              i.id === item.id ? { ...i, quantity: i.quantity + item.quantity } : i
            )
          };
        }
        return { items: [...state.items, item] };
      });
    },
    removeItem: (id) => {
      set((state) => ({
        items: state.items.filter(item => item.id !== id)
      }));
    },
    updateQuantity: (id, quantity) => {
      if (quantity <= 0) {
        get().removeItem(id);
        return;
      }
      set((state) => ({
        items: state.items.map(item =>
          item.id === id ? { ...item, quantity } : item
        )
      }));
    },
    clearCart: () => {
      set({ items: [] });
    },
    getItemCount: () => {
      return get().items.reduce((total, item) => total + item.quantity, 0);
    },
    getTotalPrice: () => {
      return get().items.reduce((total, item) => total + (item.price * item.quantity), 0);
    }
  })
);