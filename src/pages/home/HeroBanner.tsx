import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { PRODUCTS } from '../../data/products';
import { useShop } from '../../context/ShopContext';

export function HeroBanner() {
  const { setSelectedCategory, setSearchQuery } = useShop();

  // Match Air Jordan 41 or any Jordan in PRODUCTS, falling back to PRODUCTS[0]
  const heroProduct =
    PRODUCTS.find((p) => p.name.toLowerCase().includes('jordan 41')) ??
    PRODUCTS.find((p) => p.name.toLowerCase().includes('jordan')) ??
    PRODUCTS[0];

  // Upgrade Unsplash width for crisp full-bleed viewport rendering
  const heroImageUrl = heroProduct?.image.replace('w=900', 'w=1800');

  const handleScrollToCatalog = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="group relative w-full h-[calc(100svh-4rem)] lg:h-[calc(100svh-6.25rem)] min-h-[560px] bg-[#050505] text-white overflow-hidden select-none">
      {/* Full-Bleed Background Visual */}
      <img
        src={heroImageUrl}
        alt="Air Jordan 41 Amethyst"
        className="absolute inset-0 w-full h-full object-cover object-center scale-[1.01] group-hover:scale-105 transition-transform duration-1000 ease-out"
      />

      {/* Cinematic Top & Radial Studio Vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(0,0,0,0.12)_0%,rgba(5,5,5,0.72)_78%,#050505_100%)]"
      />

      {/* Bottom Gradient Scrim Blending Seamlessly into Page Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] bg-linear-to-t from-[#0a0a0a] via-[#0a0a0a]/70 to-transparent"
      />

      {/* Editorial Content Anchored Above the Fold */}
      <div className="relative z-10 h-full max-w-[1440px] mx-auto px-6 sm:px-12 pb-16 sm:pb-20 flex flex-col items-center justify-end text-center">
        <div className="flex flex-col items-center max-w-3xl">
          <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs sm:text-[13px] font-semibold uppercase tracking-widest text-white/95 mb-4">
            Available Now
          </span>

          <h1 className="font-display font-black text-5xl sm:text-7xl lg:text-[88px] leading-[0.92] uppercase tracking-tight text-white mb-4 drop-shadow-[0_6px_24px_rgba(0,0,0,0.65)]">
            AIR JORDAN 41
          </h1>

          <p className="text-sm sm:text-lg font-normal text-neutral-200 max-w-xl mb-8 drop-shadow">
            Unlock unlimited control. Now in &apos;Amethyst&apos;.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3.5">
            <Link
              to="/jordan"
              className="inline-flex items-center justify-center bg-white text-[#0a0a0a] font-semibold text-sm sm:text-[15px] px-8 py-3 rounded-full hover:bg-neutral-200 active:scale-[0.98] transition-all"
            >
              Shop
            </Link>

            <button
              type="button"
              onClick={handleScrollToCatalog}
              className="inline-flex items-center justify-center bg-black/40 backdrop-blur-md text-white border border-white/30 font-semibold text-sm sm:text-[15px] px-7 py-3 rounded-full hover:bg-white/15 hover:border-white active:scale-[0.98] transition-all cursor-pointer"
            >
              Explore All
            </button>
          </div>
        </div>

        {/* Scroll Cue to Prevent False-Floor UX on Full-Screen Hero */}
        <button
          type="button"
          onClick={handleScrollToCatalog}
          aria-label="Scroll to product catalog"
          className="absolute bottom-5 left-1/2 -translate-x-1/2 flex flex-col items-center text-white/65 hover:text-white transition-colors"
        >
          <ChevronDown size={22} className="animate-bounce" />
        </button>
      </div>
    </section>
  );
}

export default HeroBanner;
