import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { Product, CartItem, Order } from '../data/products';

export const FREE_SHIPPING_THRESHOLD = 150;
const STANDARD_SHIPPING_FEE = 8;
const TAX_RATE = 0.08;

export interface OrderTotals {
  subtotal: number;
  discountAmount: number;
  discountedSubtotal: number;
  shipping: number;
  tax: number;
  total: number;
}

export function calculateOrderTotals(
  subtotal: number,
  discountRate = 0
): OrderTotals {
  const safeSubtotal = Math.max(0, subtotal);
  const clampedRate = Math.min(1, Math.max(0, discountRate));
  const discountAmount = Number((safeSubtotal * clampedRate).toFixed(2));
  const discountedSubtotal = Number((safeSubtotal - discountAmount).toFixed(2));
  const shipping =
    discountedSubtotal >= FREE_SHIPPING_THRESHOLD || discountedSubtotal === 0
      ? 0
      : STANDARD_SHIPPING_FEE;
  const tax = Number((discountedSubtotal * TAX_RATE).toFixed(2));
  const total = Number((discountedSubtotal + shipping + tax).toFixed(2));

  return {
    subtotal: Number(safeSubtotal.toFixed(2)),
    discountAmount,
    discountedSubtotal,
    shipping,
    tax,
    total,
  };
}

interface ShopContextType {
  cart: CartItem[];
  orders: Order[];
  favorites: string[];
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  addToCart: (product: Product, size: string, quantity?: number) => void;
  removeFromCart: (productId: string, size: string) => void;
  updateQuantity: (productId: string, size: string, delta: number) => void;
  toggleFavorite: (productId: string) => void;
  placeOrder: (
    shippingAddress: Order['shippingAddress'],
    paymentMethod: string,
    discountRate?: number
  ) => Order;
  cartCount: number;
  cartSubtotal: number;
}

const ShopContext = createContext<ShopContextType | undefined>(undefined);

function readStorage<T>(key: string, fallback: T): T {
  try {
    const saved = localStorage.getItem(key);
    return saved ? (JSON.parse(saved) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function ShopProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(() =>
    readStorage<CartItem[]>('nike_clone_cart', [])
  );
  const [orders, setOrders] = useState<Order[]>(() =>
    readStorage<Order[]>('nike_clone_orders', [])
  );
  const [favorites, setFavorites] = useState<string[]>(() =>
    readStorage<string[]>('nike_clone_favorites', [])
  );
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem('nike_clone_cart', JSON.stringify(cart));
    } catch {
      // ignore storage errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem('nike_clone_orders', JSON.stringify(orders));
    } catch {
      // ignore storage errors
    }
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem('nike_clone_favorites', JSON.stringify(favorites));
    } catch {
      // ignore storage errors
    }
  }, [favorites]);

  const addToCart = (product: Product, size: string, quantity = 1) => {
    const qtyToAdd = Math.max(1, quantity);
    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.product.id === product.id && item.size === size
      );
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + qtyToAdd,
        };
        return updated;
      }
      return [...prev, { product, size, quantity: qtyToAdd }];
    });
  };

  const removeFromCart = (productId: string, size: string) => {
    setCart((prev) =>
      prev.filter((item) => !(item.product.id === productId && item.size === size))
    );
  };

  const updateQuantity = (productId: string, size: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.product.id === productId && item.size === size) {
            const nextQty = item.quantity + delta;
            return nextQty > 0 ? { ...item, quantity: nextQty } : null;
          }
          return item;
        })
        .filter((item): item is CartItem => item !== null)
    );
  };

  const toggleFavorite = (productId: string) => {
    setFavorites((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const placeOrder = (
    shippingAddress: Order['shippingAddress'],
    paymentMethod: string,
    discountRate = 0
  ): Order => {
    const totals = calculateOrderTotals(cartSubtotal, discountRate);

    const today = new Date();
    const deliveryDate = new Date(today);
    deliveryDate.setDate(today.getDate() + 4);

    const formatDate = (d: Date) =>
      d.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      });

    const newOrder: Order = {
      id: `NK-${Math.floor(100000 + Math.random() * 900000)}`,
      date: formatDate(today),
      estimatedDelivery: `Arrives by ${formatDate(deliveryDate)}`,
      status: 'Confirmed',
      items: [...cart],
      subtotal: totals.discountedSubtotal,
      shipping: totals.shipping,
      tax: totals.tax,
      total: totals.total,
      shippingAddress,
      paymentMethod,
    };

    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    return newOrder;
  };

  return (
    <ShopContext.Provider
      value={{
        cart,
        orders,
        favorites,
        searchQuery,
        setSearchQuery,
        addToCart,
        removeFromCart,
        updateQuantity,
        toggleFavorite,
        placeOrder,
        cartCount,
        cartSubtotal,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
}

export function useShop() {
  const ctx = useContext(ShopContext);
  if (!ctx) {
    throw new Error('useShop must be used within a ShopProvider');
  }
  return ctx;
}
