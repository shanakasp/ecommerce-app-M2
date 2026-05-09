import { createContext, useContext, useReducer, useCallback, useEffect, type ReactNode } from 'react';
import type { CartItem, Product } from '../types';
import { entityId } from '../lib/entityId';

type CartState = { items: CartItem[] };

type CartAction =
  | { type: 'ADD_ITEM'; payload: { product: Product; quantity?: number } }
  | { type: 'REMOVE_ITEM'; payload: string }
  | { type: 'UPDATE_QUANTITY'; payload: { id: string; quantity: number } }
  | { type: 'CLEAR_CART' };

const CartContext = createContext<{
  items: CartItem[];
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  subtotal: number;
  itemCount: number;
} | null>(null);

const cartReducer = (state: CartState, action: CartAction): CartState => {
  switch (action.type) {
    case 'ADD_ITEM': {
      const pid = entityId(action.payload.product);
      if (!pid) return state;
      const product: Product = { ...action.payload.product, id: pid };
      const existing = state.items.find((i) => entityId(i.product) === pid);
      if (existing) {
        return {
          ...state,
          items: state.items.map((i) =>
            entityId(i.product) === pid
              ? { ...i, quantity: i.quantity + (action.payload.quantity ?? 1) }
              : i
          ),
        };
      }
      return {
        ...state,
        items: [...state.items, { product, quantity: action.payload.quantity ?? 1 }],
      };
    }
    case 'REMOVE_ITEM':
      return { ...state, items: state.items.filter((i) => entityId(i.product) !== action.payload) };
    case 'UPDATE_QUANTITY': {
      if (action.payload.quantity < 1)
        return { ...state, items: state.items.filter((i) => entityId(i.product) !== action.payload.id) };
      return {
        ...state,
        items: state.items.map((i) =>
          entityId(i.product) === action.payload.id ? { ...i, quantity: action.payload.quantity } : i
        ),
      };
    }
    case 'CLEAR_CART':
      return { ...state, items: [] };
    default:
      return state;
  }
};

const getStoredCart = (): CartState => {
  try {
    const raw = localStorage.getItem('ecommerce-cart');
    if (!raw) return { items: [] };
    const parsed = JSON.parse(raw) as { items?: CartItem[] };
    const rawItems = Array.isArray(parsed.items) ? parsed.items : [];
    const items = rawItems
      .map((row) => {
        const id = entityId(row.product);
        if (!id) return null;
        return {
          ...row,
          product: { ...row.product, id } as Product,
        } satisfies CartItem;
      })
      .filter((x): x is CartItem => x != null);
    return { items };
  } catch {
    return { items: [] };
  }
};

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, getStoredCart());

  useEffect(() => {
    localStorage.setItem('ecommerce-cart', JSON.stringify({ items: state.items }));
  }, [state.items]);

  const addToCart = useCallback((product: Product, quantity = 1) => {
    if (!entityId(product)) return;
    dispatch({ type: 'ADD_ITEM', payload: { product, quantity } });
  }, []);

  const removeFromCart = useCallback((productId: string) => {
    dispatch({ type: 'REMOVE_ITEM', payload: productId });
  }, []);

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { id: productId, quantity } });
  }, []);

  const clearCart = useCallback(() => {
    dispatch({ type: 'CLEAR_CART' });
  }, []);

  const subtotal = state.items.reduce((sum, i) => sum + (i.product?.price ?? 0) * i.quantity, 0);
  const itemCount = state.items.reduce((sum, i) => sum + i.quantity, 0);

  const value = {
    items: state.items,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    subtotal,
    itemCount,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
