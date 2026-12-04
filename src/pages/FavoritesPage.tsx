import { Link } from 'react-router-dom';
import { Heart, ArrowRight } from 'lucide-react';
import { ALL_PRODUCTS } from '../data/products';
import { useShop } from '../context/ShopContext';
import { ProductCard } from './home/ProductCard';

export function FavoritesPage() {
  const { favorites } = useShop();
  const savedProducts = ALL_PRODUCTS.filter((p) => favorites.includes(p.id));

  return (
    <main className="max-w-[1360px] mx-auto px-5 sm:px-7 py-10 pb-20">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="font-display text-3xl sm:text-5xl uppercase tracking-tight text-white">
            Favorites
          </h1>
          <p className="text-neutral-400 text-sm sm:text-[15px] mt-1">
            {savedProducts.length === 0
              ? 'Save your favorite Jordan & Nike releases to revisit them anytime.'
              : `${savedProducts.length} saved ${
                  savedProducts.length === 1 ? 'item' : 'items'
                } in your wishlist`}
          </p>
        </div>

        <Link
          to="/jordan"
          className="inline-flex items-center gap-2 text-sm font-semibold text-neutral-300 hover:text-white transition-colors"
        >
          Explore Jordan Collection <ArrowRight size={16} />
        </Link>
      </div>

      {savedProducts.length === 0 ? (
        <div className="text-center py-20 px-6 bg-[#141416] border border-neutral-800 rounded-2xl">
          <Heart size={44} strokeWidth={1.5} className="mx-auto text-neutral-400" />
          <h2 className="text-2xl font-bold text-white mt-4 mb-2">
            No Favorites Yet
          </h2>
          <p className="text-neutral-400 max-w-md mx-auto mb-7">
            Tap the heart icon on any sneaker to save it here. Your favorites
            stay saved across page reloads.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center justify-center bg-white text-[#0a0a0a] font-semibold text-sm px-6 py-3 rounded-full hover:bg-neutral-200 transition-colors"
            >
              Explore Home
            </Link>
            <Link
              to="/jordan"
              className="inline-flex items-center justify-center border border-neutral-700 text-white font-semibold text-sm px-6 py-3 rounded-full hover:border-white transition-colors"
            >
              Browse Jordan
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
          {savedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </main>
  );
}
