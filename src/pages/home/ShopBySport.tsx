import { useNavigate } from 'react-router-dom';
import { CarouselSection } from '../../components/CarouselSection';
import basketballImg from '../../assets/home/jordan.avif';
import newArrivalsImg from '../../assets/home/jordan (1).avif';
import footballImg from '../../assets/home/jordan (2).avif';
import baseballImg from '../../assets/home/jordan (3).avif';
import golfImg from '../../assets/home/jordan (4).avif';
import trainingImg from '../../assets/home/jordan (5).avif';

interface SportCardItem {
  id: string;
  label: string;
  path: string;
  image: string;
  alt: string;
}

const SPORT_ITEMS: SportCardItem[] = [
  {
    id: 'new-arrivals',
    label: 'NEW ARRIVALS',
    path: '/jordan',
    image: newArrivalsImg,
    alt: 'Athlete in blue varsity jacket and hoodie for Jordan New Arrivals',
  },
  {
    id: 'basketball',
    label: 'BASKETBALL',
    path: '/jordan',
    image: basketballImg,
    alt: 'Basketball player driving under the hoop',
  },
  {
    id: 'football',
    label: 'FOOTBALL',
    path: '/sportswear',
    image: footballImg,
    alt: 'Football player with Jordan gloves and silver cleats on turf',
  },
  {
    id: 'baseball',
    label: 'BASEBALL',
    path: '/sportswear',
    image: baseballImg,
    alt: 'Baseball player holding bat with white Air Jordan cleats',
  },
  {
    id: 'golf',
    label: 'GOLF',
    path: '/gifts',
    image: golfImg,
    alt: 'Golfer swinging on green turf in Jordan Golf apparel',
  },
  {
    id: 'training',
    label: 'TRAINING',
    path: '/nikeskims',
    image: trainingImg,
    alt: 'Athlete stretching in Jordan Dome sleeveless training tank',
  },
];

export function ShopBySport() {
  const navigate = useNavigate();

  return (
    <CarouselSection
      id="shop-by-sport"
      title="SHOP BY SPORT"
      ariaLabelPrefix="sports"
      sectionClassName="w-full bg-[#0a0a0a] pt-10 sm:pt-14 pb-6 scroll-mt-16"
    >
      {SPORT_ITEMS.map((sport) => (
        <div
          key={sport.id}
          role="button"
          tabIndex={0}
          onClick={() => navigate(sport.path)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              navigate(sport.path);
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
    </CarouselSection>
  );
}
