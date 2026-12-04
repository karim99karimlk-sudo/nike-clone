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
import {
  useShop,
  calculateOrderTotals,
  FREE_SHIPPING_THRESHOLD,
} from '../context/ShopContext';

interface CheckoutFormErrors {
  fullName?: string;
  email?: string;
  address?: string;
  city?: string;
  postalCode?: string;
  country?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const POSTAL_REGEX = /^[A-Za-z0-9\s-]{3,10}$/;

export function CheckoutPage() {
  const { cart, cartSubtotal, updateQuantity, removeFromCart, placeOrder } =
    useShop();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [country, setCountry] = useState('United States');
  const [paymentMethod, setPaymentMethod] = useState('Visa ending in 4242');
  const [errors, setErrors] = useState<CheckoutFormErrors>({});

  const [promoInput, setPromoInput] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState('');

  const discountRate = promoApplied ? 0.2 : 0;
  const totals = calculateOrderTotals(cartSubtotal, discountRate);

  const handleFillDemo = () => {
    setFullName('Alex Mercer');
    setEmail('alex.mercer@university.edu');
    setAddress('742 Evergreen Terrace, Apt 4B');
    setCity('Portland, OR');
    setPostalCode('97205');
    setCountry('United States');
    setErrors({});
  };

  const clearFieldError = (field: keyof CheckoutFormErrors) => {
    setErrors((prev) => (prev[field] ? { ...prev, [field]: undefined } : prev));
  };

  const validateForm = (): CheckoutFormErrors => {
    const nextErrors: CheckoutFormErrors = {};
    if (fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (!EMAIL_REGEX.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (address.trim().length < 5) {
      nextErrors.address = 'Please enter a complete street address.';
    }
    if (city.trim().length < 2) {
      nextErrors.city = 'Please enter your city and state.';
    }
    if (!POSTAL_REGEX.test(postalCode.trim())) {
      nextErrors.postalCode = 'Enter a valid postal code (3–10 characters).';
    }
    if (country.trim().length < 2) {
      nextErrors.country = 'Please enter your country or region.';
    }
    return nextErrors;
  };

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

    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const createdOrder = placeOrder(
      {
        fullName: fullName.trim(),
        email: email.trim(),
        address: address.trim(),
        city: city.trim(),
        postalCode: postalCode.trim(),
        country: country.trim(),
      },
      paymentMethod,
      discountRate
    );

    navigate(`/orders?newOrder=${createdOrder.id}`);
  };

  const inputClass = (hasError?: string) =>
    `px-3.5 py-3 bg-[#141416] text-white border rounded-lg text-[15px] outline-none transition-colors ${
      hasError
        ? 'border-nike-orange focus:border-nike-orange'
        : 'border-neutral-800 focus:border-white'
    }`;

  if (cart.length === 0) {
    return (
      <main className="max-w-[1360px] mx-auto px-7 py-10 pb-20">
        <div className="text-center py-16 px-6 bg-[#141416] border border-neutral-800 rounded-xl">
          <ShoppingBag size={44} strokeWidth={1.6} className="mx-auto text-white" />
          <h3 className="text-2xl font-bold mt-4 mb-2 text-white">Your Nike Bag is Empty</h3>
          <p className="text-neutral-400 max-w-md mx-auto mb-6">
            Once you add sneakers to your bag, they will appear here on{' '}
            <strong className="text-white">/checkout</strong> ready to place
            an order.
          </p>
          <div className="flex justify-center gap-3 flex-wrap">
            <Link
              to="/jordan"
              className="inline-flex items-center justify-center bg-white text-[#0a0a0a] font-semibold text-[15px] px-6 py-3.5 rounded-full hover:bg-neutral-200 transition-colors"
            >
              Shop Jordan Sneakers
            </Link>
            <Link
              to="/orders"
              className="inline-flex items-center justify-center border border-neutral-700 text-white font-semibold text-[15px] px-6 py-3.5 rounded-full hover:border-white transition-colors"
            >
              View Past Orders (/orders)
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="max-w-[1360px] mx-auto px-7 py-10 pb-20">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-white">Bag & Checkout</h1>
        <p className="text-neutral-400 text-[15px] mt-1">
          Review your Nike gear, enter delivery details, and submit your order to{' '}
          <Link to="/orders" className="underline font-semibold text-white">
            /orders
          </Link>
          .
        </p>
      </div>

      <form
        noValidate
        className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start"
        onSubmit={handlePlaceOrder}
      >
        {/* Left Column: Bag Items + Delivery & Payment Forms */}
        <div className="lg:col-span-7">
          {/* Bag Items Section */}
          <section className="border-b border-neutral-800 pb-8 mb-8">
            <div className="text-xl font-bold mb-5 flex items-center justify-between text-white">
              <span>
                1. Your Bag ({cart.length} {cart.length === 1 ? 'item' : 'items'})
              </span>
              <Link to="/jordan" className="text-sm font-semibold underline text-neutral-300 hover:text-white">
                Continue Shopping
              </Link>
            </div>

            <div className="divide-y divide-neutral-800">
              {cart.map((item) => (
                <div
                  key={`${item.product.id}-${item.size}`}
                  className="flex gap-5 py-5 first:pt-0 last:pb-0"
                >
                  <Link to={`/product/${item.product.id}`} className="shrink-0">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-32 h-32 rounded-lg object-cover bg-[#f5f5f5] border border-neutral-800"
                    />
                  </Link>
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between gap-3 text-white">
                        <Link
                          to={`/product/${item.product.id}`}
                          className="text-base font-semibold hover:underline"
                        >
                          {item.product.name}
                        </Link>
                        <span className="text-base font-semibold">
                          ${(item.product.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                      <p className="text-sm text-neutral-400 mt-0.5">
                        {item.product.category}
                      </p>
                      <p className="text-sm text-neutral-400">
                        Colorway: {item.product.colorway}
                      </p>
                      <p className="text-sm text-neutral-400">
                        Size: <strong className="text-white">{item.size}</strong>
                      </p>
                    </div>

                    <div className="flex items-center gap-4 mt-3">
                      <div className="inline-flex items-center border border-neutral-700 bg-[#141416] rounded-full overflow-hidden text-white">
                        <button
                          type="button"
                          className="w-8 h-8 flex items-center justify-center font-semibold hover:bg-neutral-800 transition-colors"
                          onClick={() =>
                            updateQuantity(item.product.id, item.size, -1)
                          }
                          aria-label="Decrease quantity"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="text-[13px] font-semibold px-2.5">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          className="w-8 h-8 flex items-center justify-center font-semibold hover:bg-neutral-800 transition-colors"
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
                        className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-neutral-800 transition-colors text-neutral-400 hover:text-white"
                        onClick={() => removeFromCart(item.product.id, item.size)}
                        title="Remove from bag"
                        aria-label="Remove item"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Shipping Address Form */}
          <section className="border-b border-neutral-800 pb-8 mb-8">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-xl font-bold flex items-center gap-2.5 text-white">
                <span>2. Delivery Options</span>
                <Truck size={20} />
              </h2>
              <button
                type="button"
                onClick={handleFillDemo}
                className="text-xs font-semibold px-3.5 py-1.5 rounded-full border border-neutral-700 text-neutral-300 hover:text-white hover:border-white transition-colors"
              >
                Fill Demo Info
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="fullName" className="text-[13px] font-semibold text-neutral-300">
                  Full Name
                </label>
                <input
                  id="fullName"
                  type="text"
                  placeholder="Alex Mercer"
                  aria-invalid={Boolean(errors.fullName)}
                  className={inputClass(errors.fullName)}
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    clearFieldError('fullName');
                  }}
                />
                {errors.fullName && (
                  <span className="text-xs text-nike-orange font-medium">
                    {errors.fullName}
                  </span>
                )}
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="email" className="text-[13px] font-semibold text-neutral-300">
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  className={inputClass(errors.email)}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    clearFieldError('email');
                  }}
                />
                {errors.email && (
                  <span className="text-xs text-nike-orange font-medium">
                    {errors.email}
                  </span>
                )}
              </div>

              <div className="flex flex-col gap-1.5 sm:col-span-2">
                <label htmlFor="address" className="text-[13px] font-semibold text-neutral-300">
                  Street Address
                </label>
                <input
                  id="address"
                  type="text"
                  placeholder="742 Evergreen Terrace, Apt 4B"
                  aria-invalid={Boolean(errors.address)}
                  className={inputClass(errors.address)}
                  value={address}
                  onChange={(e) => {
                    setAddress(e.target.value);
                    clearFieldError('address');
                  }}
                />
                {errors.address && (
                  <span className="text-xs text-nike-orange font-medium">
                    {errors.address}
                  </span>
                )}
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="city" className="text-[13px] font-semibold text-neutral-300">
                  City & State
                </label>
                <input
                  id="city"
                  type="text"
                  placeholder="Portland, OR"
                  aria-invalid={Boolean(errors.city)}
                  className={inputClass(errors.city)}
                  value={city}
                  onChange={(e) => {
                    setCity(e.target.value);
                    clearFieldError('city');
                  }}
                />
                {errors.city && (
                  <span className="text-xs text-nike-orange font-medium">
                    {errors.city}
                  </span>
                )}
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="postalCode" className="text-[13px] font-semibold text-neutral-300">
                  Postal Code
                </label>
                <input
                  id="postalCode"
                  type="text"
                  placeholder="97205"
                  aria-invalid={Boolean(errors.postalCode)}
                  className={inputClass(errors.postalCode)}
                  value={postalCode}
                  onChange={(e) => {
                    setPostalCode(e.target.value);
                    clearFieldError('postalCode');
                  }}
                />
                {errors.postalCode && (
                  <span className="text-xs text-nike-orange font-medium">
                    {errors.postalCode}
                  </span>
                )}
              </div>

              <div className="flex flex-col gap-1.5 sm:col-span-2">
                <label htmlFor="country" className="text-[13px] font-semibold text-neutral-300">
                  Country / Region
                </label>
                <input
                  id="country"
                  type="text"
                  placeholder="United States"
                  aria-invalid={Boolean(errors.country)}
                  className={inputClass(errors.country)}
                  value={country}
                  onChange={(e) => {
                    setCountry(e.target.value);
                    clearFieldError('country');
                  }}
                />
                {errors.country && (
                  <span className="text-xs text-nike-orange font-medium">
                    {errors.country}
                  </span>
                )}
              </div>
            </div>
          </section>

          {/* Payment Method Section */}
          <section>
            <h2 className="text-xl font-bold mb-5 flex items-center justify-between text-white">
              <span>3. Payment Method</span>
              <CreditCard size={20} />
            </h2>

            <div className="grid grid-cols-3 gap-3 mb-4">
              {[
                { label: 'Credit Card', value: 'Visa ending in 4242' },
                { label: 'Apple Pay', value: 'Apple Pay Express' },
                { label: 'PayPal', value: 'PayPal Student Wallet' },
              ].map((option) => (
                <button
                  key={option.label}
                  type="button"
                  onClick={() => setPaymentMethod(option.value)}
                  className={`border rounded-lg p-3 flex items-center justify-center text-sm font-semibold transition-all ${
                    paymentMethod === option.value
                      ? 'border-white bg-white text-[#0a0a0a]'
                      : 'border-neutral-800 bg-[#141416] text-neutral-300 hover:border-neutral-600'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>

            <div className="bg-[#141416] border border-neutral-800 px-4 py-3.5 rounded-lg text-sm flex items-center gap-2.5 text-neutral-300">
              <ShieldCheck size={18} className="text-nike-green shrink-0" />
              <span>
                Selected payment: <strong className="text-white">{paymentMethod}</strong> (Demo student
                checkout — no real charge)
              </span>
            </div>
          </section>
        </div>

        {/* Right Column: Order Summary Sidebar */}
        <aside className="lg:col-span-5 bg-[#141416] border border-neutral-800 rounded-xl p-7 lg:sticky lg:top-24">
          <h2 className="text-[22px] font-bold mb-5 text-white">Summary</h2>

          <div className="bg-[#1c1c1e] rounded-lg p-3.5 text-[13px] mb-5 border-l-4 border-nike-green text-neutral-200">
            {totals.shipping === 0 ? (
              <strong>You qualify for Free Nike Member Shipping!</strong>
            ) : (
              <span>
                Add{' '}
                <strong>
                  ${(FREE_SHIPPING_THRESHOLD - totals.discountedSubtotal).toFixed(2)}
                </strong>{' '}
                more to unlock Free Shipping.
              </span>
            )}
          </div>

          <div className="flex gap-2 mb-4">
            <input
              type="text"
              placeholder="Promo code (NIKE20)"
              className="flex-1 px-3 py-2.5 border border-neutral-700 rounded-lg text-sm bg-[#1c1c1e] text-white placeholder:text-neutral-500 outline-none focus:border-white"
              value={promoInput}
              onChange={(e) => setPromoInput(e.target.value)}
            />
            <button
              type="button"
              onClick={handleApplyPromo}
              className="px-4 py-2.5 rounded-lg bg-[#1c1c1e] border border-neutral-600 text-white font-semibold text-[13px] hover:bg-neutral-800 transition-colors"
            >
              Apply
            </button>
          </div>

          {promoApplied && (
            <p className="text-nike-green text-[13px] font-semibold mb-3">
              ✓ Promo code NIKE20 applied (20% off)
            </p>
          )}
          {promoError && (
            <p className="text-nike-orange text-[13px] font-semibold mb-3">
              {promoError}
            </p>
          )}

          <div className="flex justify-between text-[15px] mb-3 text-neutral-300">
            <span>Subtotal</span>
            <span>${totals.subtotal.toFixed(2)}</span>
          </div>

          {promoApplied && (
            <div className="flex justify-between text-[15px] mb-3 text-nike-green font-semibold">
              <span>Student Discount (20%)</span>
              <span>-${totals.discountAmount.toFixed(2)}</span>
            </div>
          )}

          <div className="flex justify-between text-[15px] mb-3 text-neutral-300">
            <span>Estimated Shipping & Handling</span>
            <span>
              {totals.shipping === 0 ? 'Free' : `$${totals.shipping.toFixed(2)}`}
            </span>
          </div>

          <div className="flex justify-between text-[15px] mb-3 text-neutral-300">
            <span>Estimated Tax (8%)</span>
            <span>${totals.tax.toFixed(2)}</span>
          </div>

          <div className="flex justify-between text-[17px] font-bold border-y border-neutral-800 py-4 my-4 text-white">
            <span>Total</span>
            <span>${totals.total.toFixed(2)}</span>
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 bg-white text-[#0a0a0a] font-semibold text-base py-4 rounded-full hover:bg-neutral-200 transition-colors"
          >
            Place Order <ArrowRight size={18} />
          </button>

          <p className="text-xs text-neutral-400 mt-3.5 text-center">
            By placing your order, you will be redirected to{' '}
            <strong className="text-white">/orders</strong> to view your
            confirmation and tracking status.
          </p>
        </aside>
      </form>
    </main>
  );
}
