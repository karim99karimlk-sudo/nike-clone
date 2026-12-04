import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Flame } from 'lucide-react';
import { ALL_PRODUCTS } from '../data/products';
import { useShop } from '../context/ShopContext';
import { JumpmanIcon } from '../components/BrandIcons';
import { ProductCard } from './home/ProductCard';

const JORDAN_FILTERS = ['All', 'Retro Icons', 'Court Performance', 'Streetwear'];

export function JordanPage() {
  const { searchQuery } = useShop();
  const [activeFilter, setActiveFilter] = useState('All');

  const featuredJordan =
    ALL_PRODUCTS.find((p) => p.id === 'air-jordan-1-retro-high') ??
    ALL_PRODUCTS[0];

  const filteredJordans = ALL_PRODUCTS.filter((item) => {
    const matchesSearch =
      !searchQuery.trim() ||
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.colorway.toLowerCase().includes(searchQuery.toLowerCase());

    if (!matchesSearch) return false;

    if (activeFilter === 'Retro Icons') return item.name.includes('Retro');
    if (activeFilter === 'Court Performance') return item.category === 'Basketball';
    if (activeFilter === 'Streetwear') return item.category === 'Lifestyles';
    return true;
  });

  return (
    <main className="max-w-[1360px] mx-auto px-7 pb-16">
      <div className="py-6 border-b border-neutral-800 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <JumpmanIcon className="w-9 h-9 text-[#e11d48]" />
          <span className="font-display text-2xl tracking-wider uppercase text-white">
            JORDAN BRAND
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          {JORDAN_FILTERS.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-colors ${
                activeFilter === filter
                  ? 'bg-[#e11d48] text-white'
                  : 'bg-[#18181b] text-neutral-300 border border-neutral-800 hover:border-neutral-600 hover:text-white'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      <section className="my-8 mb-14">
        <div className="group relative rounded-2xl overflow-hidden bg-linear-to-br from-[#1a0508] via-[#121215] to-[#0a0a0a] border border-rose-950/70 text-white grid grid-cols-1 lg:grid-cols-12 items-center min-h-[480px]">
          <div className="lg:col-span-7 p-8 sm:p-14 z-10">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest bg-[#e11d48] text-white px-3 py-1 rounded-full mb-4">
              <Flame size={14} /> Flight Heritage • Since 1985
            </span>
            <h1 className="font-display text-5xl sm:text-7xl leading-[0.94] uppercase tracking-tight mb-5">
              AIR JORDAN 1
              <br />
              <span className="text-[#e11d48]">RETRO HIGH OG</span>
            </h1>
            <p className="text-base text-neutral-300 max-w-lg mb-8">
              Defy gravity in the silhouette that started a revolution. Crafted
              with Varsity Red full-grain leather, Wings collar stamping, and
              court-tested Air cushioning.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to={`/product/${featuredJordan.id}`}
                className="inline-flex items-center justify-center gap-2 bg-[#e11d48] text-white font-semibold text-[15px] px-7 py-3.5 rounded-full hover:bg-rose-500 transition-colors"
              >
                Shop AJ1 High (${featuredJordan.price}) <ArrowRight size={17} />
              </Link>
              <Link
                to="/checkout"
                className="inline-flex items-center justify-center gap-2 border border-neutral-700 text-white font-semibold text-[15px] px-6 py-3.5 rounded-full hover:border-white hover:bg-white/5 transition-colors"
              >
                Go to Bag
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 flex items-center justify-center p-6 lg:p-8">
            <Link to={`/product/${featuredJordan.id}`} className="w-full max-w-[470px]">
              <img
                src={featuredJordan.image}
                alt={featuredJordan.name}
                className="w-full h-[350px] object-cover rounded-xl -rotate-6 group-hover:-rotate-2 group-hover:scale-105 transition-transform duration-300 shadow-[0_25px_70px_rgba(225,29,72,0.25)]"
              />
            </Link>
          </div>
        </div>
      </section>

      <section>
        <div className="flex flex-wrap justify-between items-end gap-4 mb-7">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-white">
              {activeFilter === 'All'
                ? 'Air Jordan Footwear Collection'
                : `Jordan • ${activeFilter}`}
            </h2>
            <p className="text-sm text-neutral-400 mt-1">
              Showing {filteredJordans.length} iconic Jumpman releases
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
          {filteredJordans.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </main>
  );
}
