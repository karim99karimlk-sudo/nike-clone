import { describe, it, expect, beforeEach } from 'vitest';
import { render, act } from '@testing-library/react';
import {
  ShopProvider,
  useShop,
  calculateOrderTotals,
} from './ShopContext';
import type { Product } from '../data/products';

const MOCK_SHOE: Product = {
  id: 'test-aj4-bred',
  name: 'Air Jordan 4 Retro OG "Bred"',
  category: 'Basketball',
  price: 200,
  badge: 'OG Classic',
  colorsCount: 3,
  image: '/test-shoe.avif',
  description: 'Test description',
  sizes: ['US 9', 'US 10', 'US 11'],
  colorway: 'Black / Fire Red',
};

const BUDGET_SHOE: Product = {
  ...MOCK_SHOE,
  id: 'test-budget-shoe',
  name: 'Nike Demo Runner',
  price: 100,
};

describe('calculateOrderTotals', () => {
  it('returns all zeros for an empty subtotal', () => {
    expect(calculateOrderTotals(0)).toEqual({
      subtotal: 0,
      discountAmount: 0,
      discountedSubtotal: 0,
      shipping: 0,
      tax: 0,
      total: 0,
    });
  });

  it('charges $8 shipping when subtotal is below $150', () => {
    const totals = calculateOrderTotals(100, 0);
    expect(totals.shipping).toBe(8);
    expect(totals.tax).toBe(8);
    expect(totals.total).toBe(116);
  });

  it('grants free shipping when discounted subtotal is $150 or more', () => {
    const totals = calculateOrderTotals(200, 0);
    expect(totals.shipping).toBe(0);
    expect(totals.tax).toBe(16);
    expect(totals.total).toBe(216);
  });

  it('applies 20% NIKE20 discount and recalculates shipping and 8% tax', () => {
    // $200 with 20% off = $160 (still >= $150 free shipping), tax = $12.80, total = $172.80
    const freeShipTotals = calculateOrderTotals(200, 0.2);
    expect(freeShipTotals).toEqual({
      subtotal: 200,
      discountAmount: 40,
      discountedSubtotal: 160,
      shipping: 0,
      tax: 12.8,
      total: 172.8,
    });

    // $160 with 20% off = $128 (< $150, so $8 shipping applies), tax = $10.24, total = $146.24
    const paidShipTotals = calculateOrderTotals(160, 0.2);
    expect(paidShipTotals).toEqual({
      subtotal: 160,
      discountAmount: 32,
      discountedSubtotal: 128,
      shipping: 8,
      tax: 10.24,
      total: 146.24,
    });
  });
});

describe('ShopProvider state & persistence', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  function setupShop() {
    let shopRef!: ReturnType<typeof useShop>;

    function Harness() {
      shopRef = useShop();
      return null;
    }

    render(
      <ShopProvider>
        <Harness />
      </ShopProvider>
    );

    return {
      get current() {
        return shopRef;
      },
    };
  }

  it('adds items with custom quantity, merges same product+size, and separates different sizes', () => {
    const shop = setupShop();

    act(() => {
      shop.current.addToCart(MOCK_SHOE, 'US 10', 2);
    });
    expect(shop.current.cartCount).toBe(2);
    expect(shop.current.cartSubtotal).toBe(400);

    act(() => {
      shop.current.addToCart(MOCK_SHOE, 'US 10', 1);
      shop.current.addToCart(MOCK_SHOE, 'US 11', 1);
    });
    expect(shop.current.cart).toHaveLength(2);
    expect(shop.current.cartCount).toBe(4);
    expect(shop.current.cartSubtotal).toBe(800);
  });

  it('updates quantity and removes the line item when decremented to 0', () => {
    const shop = setupShop();

    act(() => {
      shop.current.addToCart(BUDGET_SHOE, 'US 9', 1);
    });
    expect(shop.current.cartCount).toBe(1);

    act(() => {
      shop.current.updateQuantity(BUDGET_SHOE.id, 'US 9', 2);
    });
    expect(shop.current.cartCount).toBe(3);

    act(() => {
      shop.current.updateQuantity(BUDGET_SHOE.id, 'US 9', -3);
    });
    expect(shop.current.cart).toHaveLength(0);
    expect(shop.current.cartCount).toBe(0);
  });

  it('toggles favorites and persists them to localStorage', () => {
    const shop = setupShop();

    act(() => {
      shop.current.toggleFavorite(MOCK_SHOE.id);
    });
    expect(shop.current.favorites).toContain(MOCK_SHOE.id);
    expect(JSON.parse(localStorage.getItem('nike_clone_favorites') ?? '[]')).toEqual([
      MOCK_SHOE.id,
    ]);

    act(() => {
      shop.current.toggleFavorite(MOCK_SHOE.id);
    });
    expect(shop.current.favorites).not.toContain(MOCK_SHOE.id);
  });

  it('places an order with promo discount, records it in orders, and clears the cart', () => {
    const shop = setupShop();

    act(() => {
      shop.current.addToCart(MOCK_SHOE, 'US 10', 1);
    });

    let createdOrderId = '';
    act(() => {
      const order = shop.current.placeOrder(
        {
          fullName: 'Alex Mercer',
          email: 'alex@example.com',
          address: '742 Evergreen Terrace',
          city: 'Portland, OR',
          postalCode: '97205',
          country: 'United States',
        },
        'Visa ending in 4242',
        0.2
      );
      createdOrderId = order.id;
    });

    expect(createdOrderId).toMatch(/^NK-\d{6}$/);
    expect(shop.current.cart).toHaveLength(0);
    expect(shop.current.orders).toHaveLength(1);
    expect(shop.current.orders[0].subtotal).toBe(160);
    expect(shop.current.orders[0].shipping).toBe(0);
    expect(shop.current.orders[0].tax).toBe(12.8);
    expect(shop.current.orders[0].total).toBe(172.8);
    expect(shop.current.orders[0].status).toBe('Confirmed');
  });
});
