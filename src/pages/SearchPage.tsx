import { Link, useSearchParams } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { ALL_PRODUCTS } from '../data/products';
import { useShop } from '../context/ShopContext';
import { ProductCard } from './home/ProductCard';

export function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { searchQuery, setSearchQuery } = useShop();

  const activeQuery = searchParams.get('q') ?? searchQuery;
  const trimmed = activeQuery.trim().toLowerCase();

  const matchingProducts = trimmed
    ? ALL_PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(trimmed) ||
          p.category.toLowerCase().includes(trimmed) ||
          p.colorway.toLowerCase().includes(trimmed) ||
          p.description.toLowerCase().includes(trimmed) ||
          (p.badge && p.badge.toLowerCase().includes(trimmed))
      )
    : ALL_PRODUCTS;

  const handleInputChange = (val: string) => {
    setSearchQuery(val);
    setSearchParams(val.trim() ? { q: val } : {}, { replace: true });
  };

  return (
    <main className="max-w-[1360px] mx-auto px-5 sm:px-7 py-10 pb-20">
      <div className="mb-8">
        <h1 className="font-display text-3xl sm:text-5xl uppercase tracking-tight text-white mb-4">
          {trimmed ? `Search: "${activeQuery}"` : 'Search Nike & Jordan'}
        </h1>

        <div className="relative max-w-xl">
          <Search
            size={19}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400"
          />
          <input
            type="text"
            value={activeQuery}
            onChange={(e) => handleInputChange(e.target.value)}
            placeholder='Try "Bred", "Space Jam", "Tatum", "Basketball"...'
            className="w-full bg-[#141416] border border-neutral-800 focus:border-white rounded-full pl-11 pr-11 py-3.5 text-sm sm:text-base text-white placeholder:text-neutral-500 outline-none transition-colors"
          />
          {activeQuery && (
            <button
              type="button"
              onClick={() => handleInputChange('')}
              aria-label="Clear search"
              className="absolute right-3.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full flex items-center justify-center text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors"
            >
              <X size={16} />
            </button>
          )}
        </div>

        <p className="text-sm text-neutral-400 mt-3">
          {matchingProducts.length}{' '}
          {matchingProducts.length === 1 ? 'result' : 'results'} found
        </p>
      </div>

      {matchingProducts.length === 0 ? (
        <div className="text-center py-20 px-6 bg-[#141416] border border-neutral-800 rounded-2xl">
          <h2 className="text-2xl font-bold text-white mb-2">
            No sneakers matched &ldquo;{activeQuery}&rdquo;
          </h2>
          <p className="text-neutral-400 max-w-md mx-auto mb-6">
            Try searching for &ldquo;Jordan 4&rdquo;, &ldquo;Jordan 3&rdquo;,
            &ldquo;Tatum&rdquo;, or browse the full Jordan collection.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => handleInputChange('')}
              className="bg-white text-[#0a0a0a] font-semibold text-sm px-6 py-3 rounded-full hover:bg-neutral-200 transition-colors"
            >
              Show All Products
            </button>
            <Link
              to="/jordan"
              className="border border-neutral-700 text-white font-semibold text-sm px-6 py-3 rounded-full hover:border-white transition-colors"
            >
              Go to Jordan
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
          {matchingProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </main>
  );
}
