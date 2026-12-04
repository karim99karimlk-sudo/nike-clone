import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { type Product } from '../../data/products';
import { useShop } from '../../context/ShopContext';

export function ProductCard({ product }: { product: Product }) {
  const { favorites, toggleFavorite } = useShop();
  const isFav = favorites.includes(product.id);

  return (
    <article className="group flex flex-col">
      <div className="relative bg-[#f5f5f5] border border-neutral-800/80 aspect-square overflow-hidden rounded-lg mb-3">
        <Link to={`/product/${product.id}`} className="block w-full h-full">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </Link>
        {product.badge && (
          <span className="pointer-events-none absolute top-3 left-3 bg-[#111113]/90 backdrop-blur-xs border border-neutral-700 text-nike-orange text-xs font-bold px-2.5 py-1 rounded">
            {product.badge}
          </span>
        )}
        <button
          type="button"
          className="absolute top-3 right-3 w-8.5 h-8.5 rounded-full bg-[#111113]/90 backdrop-blur-xs border border-neutral-700 flex items-center justify-center hover:scale-110 transition-transform"
          onClick={() => toggleFavorite(product.id)}
          aria-label={`Favorite ${product.name}`}
        >
          <Heart
            size={17}
            fill={isFav ? '#ffffff' : 'none'}
            color="#ffffff"
          />
        </button>
      </div>

      <Link to={`/product/${product.id}`} className="flex flex-col gap-0.5 flex-1">
        {product.badge && (
          <span className="text-nike-orange text-[13px] font-semibold">
            {product.badge}
          </span>
        )}
        <h3 className="text-base font-semibold text-white group-hover:text-neutral-300 transition-colors">
          {product.name}
        </h3>
        <p className="text-sm text-neutral-400">
          {product.category} • {product.colorsCount} Colors
        </p>
        <div className="flex items-center gap-2 mt-1.5 text-[15px] font-semibold text-white">
          <span>${product.price.toFixed(2)}</span>
          {product.originalPrice && (
            <span className="text-neutral-500 line-through font-normal">
              ${product.originalPrice.toFixed(2)}
            </span>
          )}
        </div>
      </Link>
    </article>
  );
}
