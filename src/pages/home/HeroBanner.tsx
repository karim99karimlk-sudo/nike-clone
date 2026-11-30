import { Link } from 'react-router-dom';
import { ShoppingBag, ArrowRight } from 'lucide-react';
import { PRODUCTS } from '../../data/products';
import { useShop } from '../../context/ShopContext';

export function HeroBanner() {
  const { addToCart } = useShop();
  const heroProduct = PRODUCTS[0]; // Nike Air Max Dn

  return (
    <section className="my-6 mb-12">
      <div className="group relative rounded-xl overflow-hidden bg-linear-to-br from-nike-black via-neutral-900 to-[#2b1810] text-white grid grid-cols-1 lg:grid-cols-12 items-center min-h-[480px]">
        <div className="lg:col-span-7 p-8 sm:p-14 z-10">
          <span className="inline-block text-sm font-bold uppercase tracking-widest text-[#ff6b2b] mb-3">
            Feel The Unreal
          </span>
          <h1 className="font-display text-5xl sm:text-7xl leading-[0.95] uppercase tracking-tight mb-5">
            AIR MAX DN
            <br />
            DYNAMIC AIR
          </h1>
          <p className="text-base text-neutral-300 max-w-lg mb-7">
            Engineered with dual-chamber, four-tubed Nike Air units for unreal
            comfort, max bounce, and all-day street style.
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              className="inline-flex items-center justify-center gap-2 bg-white text-nike-black font-semibold text-[15px] px-6 py-3.5 rounded-full hover:bg-neutral-200 transition-colors"
              onClick={() => addToCart(heroProduct, 'US 10')}
            >
              <ShoppingBag size={18} /> Quick Add ($160)
            </button>
            
          </div>
        </div>

        <div className="lg:col-span-5 flex items-center justify-center p-6 lg:p-8">
          <img
            src={heroProduct.image}
            alt="Nike Air Max Dn Featured Sneaker"
            className="w-full max-w-[480px] h-[340px] object-cover rounded-xl -rotate-6 group-hover:-rotate-2 group-hover:scale-105 transition-transform duration-300 shadow-2xl"
          />
        </div>
      </div>
    </section>
  );
}
