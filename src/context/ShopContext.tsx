import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { PRODUCTS, INITIAL_ORDERS, type Product, type CartItem, type Order } from '../data/products';

interface ShopContextType {
  cart: CartItem[];
  orders: Order[];
  favorites: string[];
  searchQuery: string;
  selectedCategory: string;
  setSearchQuery: (q: string) => void;
  setSelectedCategory: (cat: string) => void;
  addToCart: (product: Product, size: string) => void;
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

const DEFAULT_CART: CartItem[] = [
  {
    product: PRODUCTS[0], // Nike Air Max Dn
    size: 'US 10',
    quantity: 1,
  },
  {
    product: PRODUCTS[2], // Nike Dunk Low Retro
    size: 'US 9',
    quantity: 1,
  },
];

export function ShopProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('nike_clone_cart');
      return saved ? JSON.parse(saved) : DEFAULT_CART;
    } catch {
      return DEFAULT_CART;
    }
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const saved = localStorage.getItem('nike_clone_orders');
      return saved ? JSON.parse(saved) : INITIAL_ORDERS;
    } catch {
      return INITIAL_ORDERS;
    }
  });

  const [favorites, setFavorites] = useState<string[]>(['nike-air-max-dn']);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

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

  const addToCart = (product: Product, size: string) => {
    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.product.id === product.id && item.size === size
      );
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + 1,
        };
        return updated;
      }
      return [...prev, { product, size, quantity: 1 }];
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
    const discountedSubtotal = Math.max(0, cartSubtotal * (1 - discountRate));
    const shipping = discountedSubtotal >= 150 || discountedSubtotal === 0 ? 0 : 8;
    const tax = Number((discountedSubtotal * 0.08).toFixed(2));
    const total = Number((discountedSubtotal + shipping + tax).toFixed(2));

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
      subtotal: Number(discountedSubtotal.toFixed(2)),
      shipping,
      tax,
      total,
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
        selectedCategory,
        setSearchQuery,
        setSelectedCategory,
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
