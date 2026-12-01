import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { useShop } from '../../context/ShopContext';

// Resets on fresh page load/reload, persists across route navigation until reload
let hasScrolledDown = false;

export function HeroBanner() {
  const { setSelectedCategory, setSearchQuery } = useShop();
  const [showScrollCue, setShowScrollCue] = useState(() => !hasScrolledDown);

  useEffect(() => {
    if (!showScrollCue) return;

    const handleScroll = () => {
      if (window.scrollY > 10) {
        hasScrolledDown = true;
        setShowScrollCue(false);
        window.removeEventListener('scroll', handleScroll);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [showScrollCue]);

  const handleScrollToCatalog = () => {
    hasScrolledDown = true;
    setShowScrollCue(false);
    setSearchQuery('');
    setSelectedCategory('All');
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="group relative w-full h-[60svh] min-h-[360px] md:h-[calc(100svh-4rem)] md:min-h-[560px] lg:h-[calc(100svh-6.25rem)] bg-[#050505] text-white overflow-hidden select-none">
      {/* Full-Bleed Widescreen Hero Image (served from public/jordan.avif) */}
      <img
        src="/jordan.avif"
        alt="Air Jordan 41 Amethyst"
        className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
      />

      {/* Bottom Gradient Scrim for Crisp Text Contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[50%] bg-linear-to-t from-black/90 via-black/45 to-transparent"
      />

      {/* Centered Editorial Copy & Pill CTA */}
      <div className="relative z-10 h-full max-w-[1440px] mx-auto px-6 sm:px-12 pb-12 sm:pb-16 lg:pb-20 flex flex-col items-center justify-end text-center">
        <div className="flex flex-col items-center max-w-2xl">
          <span className="text-xs sm:text-[14px] font-semibold tracking-wide text-white/95 mb-1.5 drop-shadow">
            Available Now
          </span>

          <h1 className="font-display font-black text-4xl sm:text-6xl lg:text-[72px] leading-[0.94] uppercase tracking-tight text-white mb-2.5 drop-shadow-[0_4px_20px_rgba(0,0,0,0.6)]">
            AIR JORDAN 41
          </h1>

          <p className="text-xs sm:text-[16px] font-normal text-neutral-200 mb-6 drop-shadow">
            Unlock unlimited control. Now in &apos;Amethyst&apos;.
          </p>

          <Link
            to="/jordan"
            className="inline-flex items-center justify-center bg-white text-[#111111] font-semibold text-sm sm:text-[15px] px-7 py-2.5 rounded-full hover:bg-neutral-200 active:scale-[0.98] transition-all"
          >
            Shop
          </Link>
        </div>

        {/* Scroll Indicator: visible on enter/reload, permanently disappears once scrolled down */}
        <button
          type="button"
          onClick={handleScrollToCatalog}
          aria-label="Scroll to product catalog"
          aria-hidden={!showScrollCue}
          tabIndex={showScrollCue ? 0 : -1}
          className={`absolute bottom-5 left-1/2 -translate-x-1/2 text-white/70 hover:text-white transition-all duration-300 ${
            showScrollCue
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-2 pointer-events-none'
          }`}
        >
          <ChevronDown size={22} className={showScrollCue ? 'animate-bounce' : ''} />
        </button>
      </div>
    </section>
  );
}

export default HeroBanner;
