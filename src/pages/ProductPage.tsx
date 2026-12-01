import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Check,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Trash2,
  Truck,
} from 'lucide-react';
import { ALL_PRODUCTS, getProductById } from '../data/products';
import { useShop } from '../context/ShopContext';

export function ProductPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const {
    cart,
    favorites,
    addToCart,
    updateQuantity,
    removeFromCart,
    toggleFavorite,
  } = useShop();

  const product = getProductById(id);

  const [selectedSize, setSelectedSize] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);
  const [sizeError, setSizeError] = useState<boolean>(false);
  const [justAdded, setJustAdded] = useState<boolean>(false);

  // Reset local selection & scroll to top when switching products
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setSelectedSize(product?.sizes[2] ?? product?.sizes[0] ?? '');
    setQuantity(1);
    setSizeError(false);
    setJustAdded(false);
  }, [id, product]);

  if (!product) {
    return (
      <main className="max-w-[1360px] mx-auto px-5 sm:px-7 py-20 text-center">
        <div className="bg-[#141416] border border-neutral-800 rounded-2xl p-12 max-w-lg mx-auto">
          <h1 className="text-2xl font-bold text-white mb-2">
            Product Not Found
          </h1>
          <p className="text-neutral-400 mb-6">
            The sneaker you&apos;re looking for isn&apos;t available or the link
            is invalid.
          </p>
          <Link
            to="/"
            className="inline-flex items-center justify-center bg-white text-[#0a0a0a] font-semibold px-6 py-3 rounded-full hover:bg-neutral-200 transition-colors"
          >
            Back to Home
          </Link>
        </div>
      </main>
    );
  }

  const isFav = favorites.includes(product.id);
  const existingCartItem = cart.find(
    (item) => item.product.id === product.id && item.size === selectedSize
  );

  const relatedProducts = ALL_PRODUCTS.filter((p) => p.id !== product.id).slice(
    0,
    4
  );

  const handleAddToBag = () => {
    if (!selectedSize) {
      setSizeError(true);
      return;
    }
    setSizeError(false);
    addToCart(product, selectedSize, quantity);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1600);
  };

  return (
    <main className="max-w-[1360px] mx-auto px-5 sm:px-7 py-8 pb-20">
      {/* Top Breadcrumb / Back Navigation */}
      <div className="flex items-center justify-between gap-4 mb-8">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 text-sm font-semibold text-neutral-300 hover:text-white transition-colors"
        >
          <ArrowLeft size={18} /> Back
        </button>

        <nav className="hidden sm:flex items-center gap-2 text-xs text-neutral-400">
          <Link to="/" className="hover:text-white transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link to="/jordan" className="hover:text-white transition-colors">
            Jordan
          </Link>
          <span>/</span>
          <span className="text-white font-medium">{product.name}</span>
        </nav>
      </div>

      {/* Main 2-Column Product Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left: Product Image Stage */}
        <div className="lg:col-span-7 lg:sticky lg:top-24">
          <div className="relative aspect-square w-full bg-[#f5f5f5] rounded-xl overflow-hidden border border-neutral-800">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover object-center"
            />
            {product.badge && (
              <span className="absolute top-4 left-4 bg-[#111113]/90 backdrop-blur-xs border border-neutral-700 text-nike-orange text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-full">
                {product.badge}
              </span>
            )}
          </div>
        </div>

        {/* Right: Product Info, Size Selector, Quantity Controls & Actions */}
        <div className="lg:col-span-5 flex flex-col">
          <div className="mb-6">
            {product.badge && (
              <span className="inline-block text-nike-orange text-sm font-semibold mb-1">
                {product.badge}
              </span>
            )}
            <h1 className="font-display text-3xl sm:text-5xl uppercase tracking-tight text-white leading-[0.98] mb-2">
              {product.name}
            </h1>
            <p className="text-sm sm:text-base text-neutral-400">
              {product.category} • {product.colorsCount} Colors
            </p>

            <div className="flex items-baseline gap-3 mt-4">
              <span className="text-2xl font-bold text-white">
                ${product.price.toFixed(2)}
              </span>
              {product.originalPrice && (
                <span className="text-base text-neutral-500 line-through">
                  ${product.originalPrice.toFixed(2)}
                </span>
              )}
            </div>
          </div>

          {/* Select Size Grid */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-semibold text-white">
                Select Size
              </span>
              <span className="text-xs text-neutral-400">
                {selectedSize ? `Selected: ${selectedSize}` : 'US Sizing'}
              </span>
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
              {product.sizes.map((size) => {
                const isSelected = selectedSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => {
                      setSelectedSize(size);
                      setSizeError(false);
                    }}
                    className={`py-3 px-2 text-sm font-semibold rounded-lg border transition-all ${
                      isSelected
                        ? 'bg-white text-[#0a0a0a] border-white'
                        : 'bg-[#141416] text-neutral-200 border-neutral-800 hover:border-neutral-400 hover:text-white'
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>

            {sizeError && (
              <p className="text-nike-orange text-xs font-semibold mt-2">
                Please select a size before adding to bag.
              </p>
            )}
          </div>

          {/* Quantity Selector (Add / Remove Quantity) */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-semibold text-white">Quantity</span>
              <span className="text-xs text-neutral-400">
                Subtotal: ${(product.price * quantity).toFixed(2)}
              </span>
            </div>

            <div className="flex items-center justify-between bg-[#141416] border border-neutral-800 rounded-xl p-2">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                disabled={quantity <= 1}
                aria-label="Decrease quantity"
                className={`w-11 h-11 rounded-lg flex items-center justify-center transition-colors ${
                  quantity <= 1
                    ? 'text-neutral-600 cursor-not-allowed'
                    : 'text-white hover:bg-neutral-800'
                }`}
              >
                <Minus size={18} />
              </button>

              <span className="text-base font-bold text-white px-4">
                {quantity}
              </span>

              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                disabled={quantity >= 10}
                aria-label="Increase quantity"
                className={`w-11 h-11 rounded-lg flex items-center justify-center transition-colors ${
                  quantity >= 10
                    ? 'text-neutral-600 cursor-not-allowed'
                    : 'text-white hover:bg-neutral-800'
                }`}
              >
                <Plus size={18} />
              </button>
            </div>
          </div>

          {/* Primary Action Buttons */}
          <div className="flex flex-col gap-3 mb-6">
            <button
              type="button"
              onClick={handleAddToBag}
              className={`w-full py-4 px-6 rounded-full text-[15px] font-bold flex items-center justify-center gap-2 transition-all active:scale-[0.99] ${
                justAdded
                  ? 'bg-nike-green text-white'
                  : 'bg-white text-[#0a0a0a] hover:bg-neutral-200'
              }`}
            >
              {justAdded ? (
                <>
                  <Check size={18} /> Added {quantity} × ({selectedSize}) to Bag
                </>
              ) : (
                <>
                  <ShoppingBag size={18} /> Add to Bag — $
                  {(product.price * quantity).toFixed(2)}
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => toggleFavorite(product.id)}
              className="w-full py-3.5 px-6 rounded-full border border-neutral-700 hover:border-white text-white text-[15px] font-semibold flex items-center justify-center gap-2 transition-colors"
            >
              <Heart
                size={18}
                fill={isFav ? '#ffffff' : 'none'}
                color="#ffffff"
              />
              {isFav ? 'Favorited' : 'Favorite'}
            </button>
          </div>

          {/* Live In-Bag Controls for Currently Selected Size */}
          {existingCartItem && (
            <div className="mb-6 bg-[#141416] border border-neutral-700 rounded-xl p-4">
              <div className="flex items-center justify-between gap-3 mb-3">
                <div>
                  <p className="text-sm font-semibold text-white">
                    In Your Bag ({existingCartItem.size})
                  </p>
                  <p className="text-xs text-neutral-400">
                    Qty: {existingCartItem.quantity} • $
                    {(
                      existingCartItem.product.price * existingCartItem.quantity
                    ).toFixed(2)}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <div className="inline-flex items-center border border-neutral-700 rounded-full overflow-hidden">
                    <button
                      type="button"
                      onClick={() =>
                        updateQuantity(product.id, existingCartItem.size, -1)
                      }
                      aria-label="Remove one from bag"
                      className="w-8 h-8 flex items-center justify-center text-white hover:bg-neutral-800 transition-colors"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="text-xs font-bold px-2.5 text-white">
                      {existingCartItem.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        updateQuantity(product.id, existingCartItem.size, 1)
                      }
                      aria-label="Add one more to bag"
                      className="w-8 h-8 flex items-center justify-center text-white hover:bg-neutral-800 transition-colors"
                    >
                      <Plus size={14} />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      removeFromCart(product.id, existingCartItem.size)
                    }
                    aria-label="Remove item from bag"
                    title="Remove from bag"
                    className="w-8 h-8 rounded-full flex items-center justify-center text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>

              <Link
                to="/checkout"
                className="block w-full text-center text-xs font-bold uppercase tracking-wider py-2.5 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-white transition-colors"
              >
                Go to Bag & Checkout →
              </Link>
            </div>
          )}

          {/* Product Details & Description */}
          <div className="border-t border-neutral-800 pt-6 space-y-4">
            <p className="text-sm sm:text-[15px] leading-relaxed text-neutral-300">
              {product.description}
            </p>

            <ul className="text-sm text-neutral-400 space-y-1.5 list-disc list-inside">
              <li>
                Shown: <span className="text-neutral-200">{product.colorway}</span>
              </li>
              <li>
                Category: <span className="text-neutral-200">{product.category}</span>
              </li>
            </ul>

            <div className="pt-4 border-t border-neutral-800 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-neutral-300">
              <div className="flex items-center gap-2.5 bg-[#141416] border border-neutral-800 rounded-lg p-3">
                <Truck size={18} className="text-white shrink-0" />
                <span>Free Member Shipping on orders $150+</span>
              </div>
              <div className="flex items-center gap-2.5 bg-[#141416] border border-neutral-800 rounded-lg p-3">
                <ShieldCheck size={18} className="text-nike-green shrink-0" />
                <span>Free 60-day Nike Member returns</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* More From Jordan Section */}
      <section className="mt-20 pt-10 border-t border-neutral-800">
        <h2 className="text-lg sm:text-xl font-extrabold uppercase tracking-tight text-white mb-6">
          You Might Also Like
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {relatedProducts.map((item) => (
            <Link
              key={item.id}
              to={`/product/${item.id}`}
              className="group flex flex-col"
            >
              <div className="aspect-square bg-[#f5f5f5] overflow-hidden mb-3">
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h3 className="text-xs sm:text-sm font-extrabold uppercase tracking-tight text-white group-hover:text-neutral-300 transition-colors">
                {item.name}
              </h3>
              <p className="text-xs sm:text-sm text-neutral-400 mt-0.5">
                ${item.price.toFixed(2)}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}

export default ProductPage;
