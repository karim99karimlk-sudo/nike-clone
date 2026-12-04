import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight } from 'lucide-react';
import { ALL_PRODUCTS, type Product } from '../data/products';
import { ProductCard } from './home/ProductCard';

export type CollectionSlug = 'nikeskims' | 'sportswear' | 'gifts';

interface CollectionConfig {
  eyebrow: string;
  title: string;
  accentText: string;
  description: string;
  gradientClass: string;
  badgeColorClass: string;
  filterFn: (product: Product) => boolean;
}

const COLLECTIONS: Record<CollectionSlug, CollectionConfig> = {
  nikeskims: {
    eyebrow: 'Sculpted Performance • Limited Capsule',
    title: 'NIKESKIMS',
    accentText: 'STUDIO EDIT',
    description:
      'Minimalist tones, precision silhouettes, and effortless all-day comfort designed to move seamlessly from warmups to the street.',
    gradientClass: 'from-[#1a1418] via-[#121215] to-[#0a0a0a] border-neutral-800',
    badgeColorClass: 'bg-white text-[#0a0a0a]',
    filterFn: (p) =>
      p.category === 'Lifestyles' || p.id.includes('space-jam') || p.id.includes('tatum'),
  },
  sportswear: {
    eyebrow: 'Court to Gridiron • Built to Compete',
    title: 'NIKE',
    accentText: 'SPORTSWEAR',
    description:
      'Heritage retro silhouettes and modern signature footwear engineered for explosive cuts, responsive cushioning, and unmistakable street presence.',
    gradientClass: 'from-[#0d1926] via-[#121215] to-[#0a0a0a] border-sky-950/70',
    badgeColorClass: 'bg-sky-500 text-white',
    filterFn: (p) => p.category === 'Basketball' || p.category === 'Football',
  },
  gifts: {
    eyebrow: 'Holiday & Member Exclusives',
    title: 'CURATED',
    accentText: 'GIFT GUIDE',
    description:
      'Iconic drops, festive Retro 3 editions, and fan-favorite silhouettes ready to wrap. Use promo code NIKE20 at checkout for 20% off.',
    gradientClass: 'from-[#1e120a] via-[#121215] to-[#0a0a0a] border-amber-950/70',
    badgeColorClass: 'bg-nike-orange text-white',
    filterFn: () => true,
  },
};

export function CollectionPage({ slug }: { slug: CollectionSlug }) {
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>(
    'featured'
  );

  const config = COLLECTIONS[slug];
  const baseProducts = ALL_PRODUCTS.filter(config.filterFn);
  const products = [...baseProducts].sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price;
    if (sortBy === 'price-desc') return b.price - a.price;
    return 0;
  });

  return (
    <main className="max-w-[1360px] mx-auto px-5 sm:px-7 py-8 pb-20">
      {/* Collection Hero */}
      <section
        className={`rounded-2xl border bg-linear-to-br ${config.gradientClass} p-8 sm:p-14 mb-12`}
      >
        <span
          className={`inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest px-3.5 py-1 rounded-full mb-4 ${config.badgeColorClass}`}
        >
          <Sparkles size={13} /> {config.eyebrow}
        </span>

        <h1 className="font-display text-5xl sm:text-7xl leading-[0.94] uppercase tracking-tight text-white mb-4">
          {config.title}{' '}
          <span className="text-neutral-400">{config.accentText}</span>
        </h1>

        <p className="text-sm sm:text-base text-neutral-300 max-w-2xl mb-7">
          {config.description}
        </p>

        <div className="flex flex-wrap gap-3">
          <Link
            to="/checkout"
            className="inline-flex items-center gap-2 bg-white text-[#0a0a0a] font-semibold text-sm px-6 py-3 rounded-full hover:bg-neutral-200 transition-colors"
          >
            Go to Bag <ArrowRight size={16} />
          </Link>
          <Link
            to="/jordan"
            className="inline-flex items-center gap-2 border border-neutral-700 text-white font-semibold text-sm px-6 py-3 rounded-full hover:border-white transition-colors"
          >
            All Jordan Releases
          </Link>
        </div>
      </section>

      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-7">
        <p className="text-sm text-neutral-400">
          Showing <strong className="text-white">{products.length}</strong> curated
          releases
        </p>

        <div className="flex items-center gap-2">
          <label htmlFor="collection-sort" className="text-xs text-neutral-400">
            Sort by:
          </label>
          <select
            id="collection-sort"
            value={sortBy}
            onChange={(e) =>
              setSortBy(e.target.value as 'featured' | 'price-asc' | 'price-desc')
            }
            className="bg-[#141416] border border-neutral-800 rounded-full px-4 py-2 text-xs sm:text-sm font-medium text-white outline-none focus:border-white"
          >
            <option value="featured">Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </main>
  );
}
