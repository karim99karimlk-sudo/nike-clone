import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Trash2,
  Plus,
  Minus,
  ShieldCheck,
  Truck,
  CreditCard,
  ShoppingBag,
  ArrowRight,
} from 'lucide-react';
import { useShop } from '../context/ShopContext';

export function CheckoutPage() {
  const { cart, cartSubtotal, updateQuantity, removeFromCart, placeOrder } =
    useShop();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState('Alex Mercer');
  const [email, setEmail] = useState('alex.mercer@university.edu');
  const [address, setAddress] = useState('742 Evergreen Terrace, Apt 4B');
  const [city, setCity] = useState('Portland, OR');
  const [postalCode, setPostalCode] = useState('97205');
  const [country, setCountry] = useState('United States');
  const [paymentMethod, setPaymentMethod] = useState('Visa ending in 4242');

  const [promoInput, setPromoInput] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState('');

  const discountRate = promoApplied ? 0.2 : 0;
  const discountAmount = Number((cartSubtotal * discountRate).toFixed(2));
  const discountedSubtotal = Number((cartSubtotal - discountAmount).toFixed(2));
  const shippingCost =
    discountedSubtotal >= 150 || discountedSubtotal === 0 ? 0 : 8;
  const estimatedTax = Number((discountedSubtotal * 0.08).toFixed(2));
  const orderTotal = Number(
    (discountedSubtotal + shippingCost + estimatedTax).toFixed(2)
  );

  const handleApplyPromo = () => {
    if (promoInput.trim().toUpperCase() === 'NIKE20') {
      setPromoApplied(true);
      setPromoError('');
    } else {
      setPromoError('Try code NIKE20 for 20% off');
    }
  };

  const handlePlaceOrder = (e: FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    const createdOrder = placeOrder(
      {
        fullName,
        email,
        address,
        city,
        postalCode,
        country,
      },
      paymentMethod,
      discountRate
    );

    navigate(`/orders?newOrder=${createdOrder.id}`);
  };

  if (cart.length === 0) {
    return (
      <main className="container page-wrapper">
        <div className="empty-state">
          <ShoppingBag size={44} strokeWidth={1.6} />
          <h3>Your Nike Bag is Empty</h3>
          <p>
            Once you add sneakers to your bag, they will appear here on{' '}
            <strong>/checkout</strong> ready to place an order.
          </p>
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '12px',
              flexWrap: 'wrap',
            }}
          >
            <Link to="/" className="btn-primary">
              Shop Nike Sneakers
            </Link>
            <Link to="/orders" className="btn-outline-dark">
              View Past Orders (/orders)
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="container page-wrapper">
      <div className="page-header">
        <h1 className="page-title">Bag & Checkout</h1>
        <p className="page-subtitle">
          Review your Nike gear, enter delivery details, and submit your order to{' '}
          <Link to="/orders" style={{ textDecoration: 'underline', fontWeight: 600 }}>
            /orders
          </Link>
          .
        </p>
      </div>

      <form className="checkout-layout" onSubmit={handlePlaceOrder}>
        {/* Left Column: Bag Items + Delivery & Payment Forms */}
        <div>
          {/* Bag Items Section */}
          <section className="checkout-section">
            <div className="checkout-section-title">
              <span>1. Your Bag ({cart.length} {cart.length === 1 ? 'item' : 'items'})</span>
              <Link
                to="/"
                style={{ fontSize: '14px', fontWeight: 600, textDecoration: 'underline' }}
              >
                Continue Shopping
              </Link>
            </div>

            {cart.map((item) => (
              <div
                key={`${item.product.id}-${item.size}`}
                className="bag-item"
              >
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  className="bag-item-img"
                />
                <div className="bag-item-details">
                  <div>
                    <div className="bag-item-top">
                      <h3 className="bag-item-name">{item.product.name}</h3>
                      <span className="bag-item-price">
                        ${(item.product.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                    <p className="bag-item-sub">{item.product.category}</p>
                    <p className="bag-item-sub">
                      Colorway: {item.product.colorway}
                    </p>
                    <p className="bag-item-sub">
                      Size: <strong>{item.size}</strong>
                    </p>
                  </div>

                  <div className="bag-item-controls">
                    <div className="qty-control">
                      <button
                        type="button"
                        className="qty-btn"
                        onClick={() =>
                          updateQuantity(item.product.id, item.size, -1)
                        }
                        aria-label="Decrease quantity"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="qty-value">{item.quantity}</span>
                      <button
                        type="button"
                        className="qty-btn"
                        onClick={() =>
                          updateQuantity(item.product.id, item.size, 1)
                        }
                        aria-label="Increase quantity"
                      >
                        <Plus size={14} />
                      </button>
                    </div>

                    <button
                      type="button"
                      className="icon-btn"
                      onClick={() => removeFromCart(item.product.id, item.size)}
                      title="Remove from bag"
                      aria-label="Remove item"
                    >
                      <Trash2 size={18} color="#707072" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </section>

          {/* Shipping Address Form */}
          <section className="checkout-section">
            <h2 className="checkout-section-title">
              <span>2. Delivery Options</span>
              <Truck size={20} />
            </h2>

            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="fullName">Full Name</label>
                <input
                  id="fullName"
                  type="text"
                  className="form-input"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  id="email"
                  type="email"
                  className="form-input"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="form-group full-width">
                <label htmlFor="address">Street Address</label>
                <input
                  id="address"
                  type="text"
                  className="form-input"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="city">City & State</label>
                <input
                  id="city"
                  type="text"
                  className="form-input"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="postalCode">Postal Code</label>
                <input
                  id="postalCode"
                  type="text"
                  className="form-input"
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  required
                />
              </div>

              <div className="form-group full-width">
                <label htmlFor="country">Country / Region</label>
                <input
                  id="country"
                  type="text"
                  className="form-input"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  required
                />
              </div>
            </div>
          </section>

          {/* Payment Method Section */}
          <section className="checkout-section">
            <h2 className="checkout-section-title">
              <span>3. Payment Method</span>
              <CreditCard size={20} />
            </h2>

            <div className="payment-options">
              {[
                { label: 'Credit Card', value: 'Visa ending in 4242' },
                { label: 'Apple Pay', value: 'Apple Pay Express' },
                { label: 'PayPal', value: 'PayPal Student Wallet' },
              ].map((option) => (
                <button
                  key={option.label}
                  type="button"
                  className={`payment-option ${
                    paymentMethod === option.value ? 'active' : ''
                  }`}
                  onClick={() => setPaymentMethod(option.value)}
                >
                  {option.label}
                </button>
              ))}
            </div>

            <div
              style={{
                backgroundColor: '#f5f5f5',
                padding: '14px 16px',
                borderRadius: '8px',
                fontSize: '14px',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
              }}
            >
              <ShieldCheck size={18} color="#007d48" />
              <span>
                Selected payment: <strong>{paymentMethod}</strong> (Demo student
                checkout — no real charge)
              </span>
            </div>
          </section>
        </div>

        {/* Right Column: Order Summary Sidebar */}
        <aside className="summary-card">
          <h2 className="summary-title">Summary</h2>

          <div className="free-shipping-notice">
            {shippingCost === 0 ? (
              <strong>You qualify for Free Nike Member Shipping!</strong>
            ) : (
              <span>
                Add <strong>${(150 - discountedSubtotal).toFixed(2)}</strong> more
                to unlock Free Shipping.
              </span>
            )}
          </div>

          <div className="promo-code-box">
            <input
              type="text"
              placeholder="Promo code (NIKE20)"
              value={promoInput}
              onChange={(e) => setPromoInput(e.target.value)}
            />
            <button type="button" onClick={handleApplyPromo}>
              Apply
            </button>
          </div>
          {promoApplied && (
            <p
              style={{
                color: '#007d48',
                fontSize: '13px',
                fontWeight: 600,
                marginBottom: '12px',
              }}
            >
              ✓ Promo code NIKE20 applied (20% off)
            </p>
          )}
          {promoError && (
            <p
              style={{
                color: '#fa5400',
                fontSize: '13px',
                fontWeight: 600,
                marginBottom: '12px',
              }}
            >
              {promoError}
            </p>
          )}

          <div className="summary-row">
            <span>Subtotal</span>
            <span>${cartSubtotal.toFixed(2)}</span>
          </div>

          {promoApplied && (
            <div className="summary-row" style={{ color: '#007d48', fontWeight: 600 }}>
              <span>Student Discount (20%)</span>
              <span>-${discountAmount.toFixed(2)}</span>
            </div>
          )}

          <div className="summary-row">
            <span>Estimated Shipping & Handling</span>
            <span>{shippingCost === 0 ? 'Free' : `$${shippingCost.toFixed(2)}`}</span>
          </div>

          <div className="summary-row">
            <span>Estimated Tax (8%)</span>
            <span>${estimatedTax.toFixed(2)}</span>
          </div>

          <div className="summary-total">
            <span>Total</span>
            <span>${orderTotal.toFixed(2)}</span>
          </div>

          <button
            type="submit"
            className="btn-primary"
            style={{ width: '100%', padding: '16px', fontSize: '16px' }}
          >
            Place Order <ArrowRight size={18} />
          </button>

          <p
            style={{
              fontSize: '12px',
              color: '#707072',
              marginTop: '14px',
              textAlign: 'center',
            }}
          >
            By placing your order, you will be redirected to{' '}
            <strong>/orders</strong> to view your confirmation and tracking status.
          </p>
        </aside>
      </form>
    </main>
  );
}
