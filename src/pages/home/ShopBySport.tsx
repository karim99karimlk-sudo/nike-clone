import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import basketballImg from '../../assets/home/jordan.avif';
import newArrivalsImg from '../../assets/home/jordan (1).avif';
import footballImg from '../../assets/home/jordan (2).avif';
import baseballImg from '../../assets/home/jordan (3).avif';
import golfImg from '../../assets/home/jordan (4).avif';
import trainingImg from '../../assets/home/jordan (5).avif';

interface SportCardItem {
  id: string;
  label: string;
  category: string;
  image: string;
  alt: string;
}

const SPORT_ITEMS: SportCardItem[] = [
  {
    id: 'new-arrivals',
    label: 'NEW ARRIVALS',
    category: 'All',
    image: newArrivalsImg,
    alt: 'Athlete in blue varsity jacket and hoodie for Jordan New Arrivals',
  },
  {
    id: 'basketball',
    label: 'BASKETBALL',
    category: 'Basketball',
    image: basketballImg,
    alt: 'Basketball player driving under the hoop',
  },
  {
    id: 'football',
    label: 'FOOTBALL',
    category: 'All',
    image: footballImg,
    alt: 'Football player with Jordan gloves and silver cleats on turf',
  },
  {
    id: 'baseball',
    label: 'BASEBALL',
    category: 'All',
    image: baseballImg,
    alt: 'Baseball player holding bat with white Air Jordan cleats',
  },
  {
    id: 'golf',
    label: 'GOLF',
    category: 'Lifestyles',
    image: golfImg,
    alt: 'Golfer swinging on green turf in Jordan Golf apparel',
  },
  {
    id: 'training',
    label: 'TRAINING',
    category: 'Running',
    image: trainingImg,
    alt: 'Athlete stretching in Jordan Dome sleeveless training tank',
  },
];

export function ShopBySport() {
  const navigate = useNavigate();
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

  const handleCardClick = () => {
    navigate('/jordan');
  };

  return (
    <section id="shop-by-sport" className="w-full bg-[#0a0a0a] pt-10 sm:pt-14 pb-6 scroll-mt-16">
      {/* Section Header Row */}
      <div className="max-w-[1440px] mx-auto pl-6 pr-5 sm:pl-10 sm:pr-7 lg:pl-14 lg:pr-12 mb-5 flex items-center justify-between gap-4">
        <h2 className="text-base sm:text-xl font-extrabold uppercase tracking-tight text-white">
          SHOP BY SPORT
        </h2>

        {/* Carousel Circular Navigation Arrows */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => scrollByCards('left')}
            disabled={!canScrollLeft}
            aria-label="Scroll sports left"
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
            aria-label="Scroll sports right"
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

      {/* Horizontal Edge-to-Edge Cards Track */}
      <div
        ref={trackRef}
        onScroll={updateScrollButtons}
        className="flex gap-3 overflow-x-auto scroll-smooth snap-x snap-mandatory pl-6 pr-5 sm:pl-10 sm:pr-7 lg:pl-[max(3.5rem,calc((100%-1440px)/2+3.5rem))] lg:pr-12 scroll-pl-6 sm:scroll-pl-10 lg:scroll-pl-[max(3.5rem,calc((100%-1440px)/2+3.5rem))] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {SPORT_ITEMS.map((sport) => (
          <div
            key={sport.id}
            role="button"
            tabIndex={0}
            onClick={() => handleCardClick()}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleCardClick();
              }
            }}
            className="group relative shrink-0 snap-start w-[80vw] sm:w-[46vw] lg:w-[30.5%] xl:w-[31.2%] aspect-[3/4] overflow-hidden bg-[#141416] cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-white"
          >
            <img
              src={sport.image}
              alt={sport.alt}
              loading="lazy"
              className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
            />

            {/* Subtle Bottom Scrim for Pill Contrast */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-linear-to-t from-black/75 via-black/25 to-transparent"
            />

            {/* Bottom-Left White Pill CTA */}
            <span className="absolute bottom-6 left-6 sm:bottom-8 sm:left-8 inline-flex items-center justify-center bg-white text-[#111111] font-extrabold text-[11px] sm:text-[13px] tracking-wide uppercase px-5 py-2.5 rounded-full shadow-lg group-hover:bg-neutral-200 transition-colors">
              {sport.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ShopBySport;
