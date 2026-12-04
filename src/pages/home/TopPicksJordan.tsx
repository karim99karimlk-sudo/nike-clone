import { Link } from 'react-router-dom';
import { CarouselSection } from '../../components/CarouselSection';
import { TOP_PICKS_JORDAN } from '../../data/products';

export function TopPicksJordan() {
  return (
    <CarouselSection
      title="TOP PICKS FROM JORDAN"
      ariaLabelPrefix="top picks"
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
    </CarouselSection>
  );
}
