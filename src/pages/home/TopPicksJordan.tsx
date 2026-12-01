import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { TOP_PICKS_JORDAN } from '../../data/products';

export function TopPicksJordan() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollButtons = () => {
    const el = trackRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 8);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  };

  useEffect(() => {
    updateScrollButtons();
    const el = trackRef.current;
    if (!el) return;

    const resizeObserver = new ResizeObserver(updateScrollButtons);
    resizeObserver.observe(el);

    return () => resizeObserver.disconnect();
  }, []);

  const scrollByCards = (direction: 'left' | 'right') => {
    const el = trackRef.current;
    if (!el) return;
    const distance = Math.max(el.clientWidth * 0.65, 320);
    el.scrollBy({
      left: direction === 'left' ? -distance : distance,
      behavior: 'smooth',
    });
  };

  return (
    <section className="w-full bg-[#0a0a0a] pt-10 sm:pt-14 pb-8">
      {/* Section Header Row */}
      <div className="max-w-[1440px] mx-auto pl-6 pr-5 sm:pl-10 sm:pr-7 lg:pl-14 lg:pr-12 mb-5 flex items-center justify-between gap-4">
        <h2 className="text-base sm:text-xl font-extrabold uppercase tracking-tight text-white">
          TOP PICKS FROM JORDAN
        </h2>

        {/* Carousel Circular Navigation Arrows */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => scrollByCards('left')}
            disabled={!canScrollLeft}
            aria-label="Scroll top picks left"
            className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center transition-colors ${
              canScrollLeft
                ? 'bg-[#3a3a3d] text-white hover:bg-[#52525b]'
                : 'bg-[#1a1a1d] text-neutral-600 cursor-not-allowed'
            }`}
          >
            <ChevronLeft size={20} strokeWidth={2} />
          </button>

          <button
            type="button"
            onClick={() => scrollByCards('right')}
            disabled={!canScrollRight}
            aria-label="Scroll top picks right"
            className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center transition-colors ${
              canScrollRight
                ? 'bg-[#3a3a3d] text-white hover:bg-[#52525b]'
                : 'bg-[#1a1a1d] text-neutral-600 cursor-not-allowed'
            }`}
          >
            <ChevronRight size={20} strokeWidth={2} />
          </button>
        </div>
      </div>

      {/* Horizontal Edge-to-Edge Product Cards Track */}
      <div
        ref={trackRef}
        onScroll={updateScrollButtons}
        className="flex gap-3 overflow-x-auto scroll-smooth snap-x snap-mandatory pl-6 pr-5 sm:pl-10 sm:pr-7 lg:pl-[max(3.5rem,calc((100%-1440px)/2+3.5rem))] lg:pr-12 scroll-pl-6 sm:scroll-pl-10 lg:scroll-pl-[max(3.5rem,calc((100%-1440px)/2+3.5rem))] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {TOP_PICKS_JORDAN.map((product) => (
          <Link
            key={product.id}
            to={`/product/${product.id}`}
            className="group shrink-0 snap-start w-[80vw] sm:w-[46vw] lg:w-[30.5%] xl:w-[31.2%] flex flex-col focus-visible:outline-2 focus-visible:outline-white"
          >
            {/* Light Square Product Stage Matching Reference */}
            <div className="relative w-full aspect-square bg-[#f5f5f5] overflow-hidden">
              <img
                src={product.image}
                alt={product.name}
                loading="lazy"
                className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>

            {/* Bold Uppercase Title Below Card */}
            <h3 className="mt-3.5 text-xs sm:text-[14px] font-extrabold uppercase tracking-tight text-white group-hover:text-neutral-300 transition-colors">
              {product.name}
            </h3>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default TopPicksJordan;
