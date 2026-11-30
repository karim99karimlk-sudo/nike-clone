import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Check, ArrowRight } from 'lucide-react';
import { PRODUCTS, type Product } from '../data/products';
import { useShop } from '../context/ShopContext';

const CATEGORIES = [
  'All',
  'Lifestyle',
  'Running',
  'Basketball',
  "Men's Shoes",
  "Women's Shoes",
];

function ProductCard({ product }: { product: Product }) {
  const { addToCart, favorites, toggleFavorite } = useShop();
  const [selectedSize, setSelectedSize] = useState(product.sizes[2] || product.sizes[0]);
  const [justAdded, setJustAdded] = useState(false);

  const isFav = favorites.includes(product.id);

  const handleAdd = () => {
    addToCart(product, selectedSize);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <article className="group flex flex-col">
      <div className="relative bg-nike-light aspect-square overflow-hidden rounded-lg mb-3">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {product.badge && (
          <span className="absolute top-3 left-3 bg-white text-nike-orange text-xs font-bold px-2.5 py-1 rounded shadow-xs">
            {product.badge}
          </span>
        )}
        <button
          type="button"
          className="absolute top-3 right-3 w-8.5 h-8.5 rounded-full bg-white flex items-center justify-center shadow-xs hover:scale-110 transition-transform"
          onClick={() => toggleFavorite(product.id)}
          aria-label={`Favorite ${product.name}`}
        >
          <Heart
            size={17}
            fill={isFav ? '#111111' : 'none'}
            color="#111111"
          />
        </button>
      </div>

      <div className="flex flex-col gap-0.5 flex-1">
        {product.badge && (
          <span className="text-nike-orange text-[13px] font-semibold">
            {product.badge}
          </span>
        )}
        <h3 className="text-base font-semibold text-nike-black">{product.name}</h3>
        <p className="text-sm text-nike-gray">
          {product.category} • {product.colorsCount} Colors
        </p>
        <div className="flex items-center gap-2 mt-1.5 text-[15px] font-semibold">
          <span>${product.price.toFixed(2)}</span>
          {product.originalPrice && (
            <span className="text-nike-gray line-through font-normal">
              ${product.originalPrice.toFixed(2)}
            </span>
          )}
        </div>
      </div>

      <div className="mt-3 flex flex-col gap-2">
        <div className="flex flex-wrap gap-1.5" aria-label="Select Shoe Size">
          {product.sizes.slice(0, 5).map((size) => (
            <button
              key={size}
              type="button"
              onClick={() => setSelectedSize(size)}
              className={`text-[11px] font-semibold px-2 py-1 border rounded transition-colors ${
                selectedSize === size
                  ? 'bg-nike-black text-white border-nike-black'
                  : 'bg-white text-nike-black border-neutral-200 hover:border-nike-black'
              }`}
            >
              {size}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={handleAdd}
          className={`w-full text-white text-sm font-semibold py-2.5 px-4 rounded-full flex items-center justify-center gap-2 transition-colors ${
            justAdded
              ? 'bg-nike-green'
              : 'bg-nike-black hover:bg-neutral-800'
          }`}
        >
          {justAdded ? (
            <>
              <Check size={16} /> Added ({selectedSize})
            </>
          ) : (
            <>
              <ShoppingBag size={16} /> Add to Bag
            </>
          )}
        </button>
      </div>
    </article>
  );
}

export function HomePage() {
  const {
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    addToCart,
  } = useShop();

  const heroProduct = PRODUCTS[0]; // Nike Air Max Dn

  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesCategory =
      selectedCategory === 'All' || product.category === selectedCategory;
    const matchesQuery =
      !searchQuery.trim() ||
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.colorway.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  return (
    <main className="max-w-[1360px] mx-auto px-7">
      {/* Hero Banner */}
      <section className="my-6 mb-12">
        <div className="group relative rounded-xl overflow-hidden bg-linear-to-br from-nike-black via-neutral-900 to-[#2b1810] text-white grid grid-cols-1 lg:grid-cols-12 items-center min-h-[480px]">
          <div className="lg:col-span-7 p-8 sm:p-14 z-10">
            <span className="inline-block text-sm font-bold uppercase tracking-widest text-[#ff6b2b] mb-3">
              Feel The Unreal
            </span>
            <h1 className="font-display text-5xl sm:text-7xl leading-[0.95] uppercase tracking-tight mb-5">
              AIR MAX DN
              <br />
              DYNAMIC AIR
            </h1>
            <p className="text-base text-neutral-300 max-w-lg mb-7">
              Engineered with dual-chamber, four-tubed Nike Air units for unreal
              comfort, max bounce, and all-day street style.
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                className="inline-flex items-center justify-center gap-2 bg-white text-nike-black font-semibold text-[15px] px-6 py-3.5 rounded-full hover:bg-neutral-200 transition-colors"
                onClick={() => addToCart(heroProduct, 'US 10')}
              >
                <ShoppingBag size={18} /> Quick Add ($160)
              </button>
              <Link
                to="/checkout"
                className="inline-flex items-center justify-center gap-2 border border-white/35 text-white font-semibold text-[15px] px-6 py-3.5 rounded-full hover:border-white hover:bg-white/10 transition-colors"
              >
                View Bag & Checkout <ArrowRight size={17} />
              </Link>
              <Link
                to="/orders"
                className="inline-flex items-center justify-center gap-2 border border-white/35 text-white font-semibold text-[15px] px-6 py-3.5 rounded-full hover:border-white hover:bg-white/10 transition-colors"
              >
                Track Orders
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 flex items-center justify-center p-6 lg:p-8">
            <img
              src={heroProduct.image}
              alt="Nike Air Max Dn Featured Sneaker"
              className="w-full max-w-[480px] h-[340px] object-cover rounded-xl -rotate-6 group-hover:-rotate-2 group-hover:scale-105 transition-transform duration-300 shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* Product Catalog & Category Filtering */}
      <section>
        <div className="flex flex-wrap justify-between items-end gap-4 mb-6">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">
              {selectedCategory === 'All'
                ? 'Popular Right Now'
                : selectedCategory}
            </h2>
            {searchQuery && (
              <p className="text-sm text-nike-gray mt-1">
                Showing results for "{searchQuery}" ({filteredProducts.length}) —{' '}
                <button
                  type="button"
                  className="underline font-semibold text-nike-black"
                  onClick={() => setSearchQuery('')}
                >
                  Clear search
                </button>
              </p>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-4.5 py-2 rounded-full text-sm font-semibold transition-colors ${
                  selectedCategory === category
                    ? 'bg-nike-black text-white'
                    : 'bg-nike-light text-nike-black hover:bg-neutral-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="text-center py-16 px-6 bg-nike-light rounded-xl mb-16">
            <h3 className="text-xl font-bold mb-2">
              No Nike products matched your filter
            </h3>
            <p className="text-nike-gray max-w-md mx-auto mb-6">
              Try clearing your search query or switching to another category.
            </p>
            <button
              type="button"
              className="inline-flex items-center justify-center bg-nike-black text-white font-semibold text-sm px-6 py-3.5 rounded-full hover:opacity-85 transition-opacity"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-8 mb-16">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* Nike Membership / Student Project Route Banner */}
      <section className="bg-nike-light rounded-xl p-9 sm:p-12 mb-16 flex flex-wrap items-center justify-between gap-6">
        <div>
          <h3 className="font-display text-4xl uppercase leading-tight mb-2">
            BECOME A NIKE MEMBER
          </h3>
          <p className="text-nike-gray max-w-xl">
            Sign up for free. Join the community to get fast checkout on{' '}
            <strong className="text-nike-black">/checkout</strong> and real-time
            package tracking on <strong className="text-nike-black">/orders</strong>.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            to="/checkout"
            className="inline-flex items-center justify-center bg-nike-black text-white font-semibold text-[15px] px-6 py-3.5 rounded-full hover:opacity-85 transition-opacity"
          >
            Go to /checkout
          </Link>
          <Link
            to="/orders"
            className="inline-flex items-center justify-center border border-neutral-300 text-nike-black font-semibold text-[15px] px-6 py-3.5 rounded-full hover:border-nike-black transition-colors"
          >
            Go to /orders
          </Link>
        </div>
      </section>
    </main>
  );
}
