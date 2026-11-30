import { useState } from 'react';
import { Heart, ShoppingBag, Check } from 'lucide-react';
import { type Product } from '../../data/products';
import { useShop } from '../../context/ShopContext';

export function ProductCard({ product }: { product: Product }) {
  const { addToCart, favorites, toggleFavorite } = useShop();
  const [selectedSize, setSelectedSize] = useState(
    product.sizes[2] || product.sizes[0]
  );
  const [justAdded, setJustAdded] = useState(false);

  const isFav = favorites.includes(product.id);

  const handleAdd = () => {
    addToCart(product, selectedSize);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <article className="group flex flex-col">
      <div className="relative bg-nike-light aspect-square overflow-hidden rounded-lg mb-3">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {product.badge && (
          <span className="absolute top-3 left-3 bg-white text-nike-orange text-xs font-bold px-2.5 py-1 rounded shadow-xs">
            {product.badge}
          </span>
        )}
        <button
          type="button"
          className="absolute top-3 right-3 w-8.5 h-8.5 rounded-full bg-white flex items-center justify-center shadow-xs hover:scale-110 transition-transform"
          onClick={() => toggleFavorite(product.id)}
          aria-label={`Favorite ${product.name}`}
        >
          <Heart
            size={17}
            fill={isFav ? '#111111' : 'none'}
            color="#111111"
          />
        </button>
      </div>

      <div className="flex flex-col gap-0.5 flex-1">
        {product.badge && (
          <span className="text-nike-orange text-[13px] font-semibold">
            {product.badge}
          </span>
        )}
        <h3 className="text-base font-semibold text-nike-black">{product.name}</h3>
        <p className="text-sm text-nike-gray">
          {product.category} • {product.colorsCount} Colors
        </p>
        <div className="flex items-center gap-2 mt-1.5 text-[15px] font-semibold">
          <span>${product.price.toFixed(2)}</span>
          {product.originalPrice && (
            <span className="text-nike-gray line-through font-normal">
              ${product.originalPrice.toFixed(2)}
            </span>
          )}
        </div>
      </div>

      <div className="mt-3 flex flex-col gap-2">
        <div className="flex flex-wrap gap-1.5" aria-label="Select Shoe Size">
          {product.sizes.slice(0, 5).map((size) => (
            <button
              key={size}
              type="button"
              onClick={() => setSelectedSize(size)}
              className={`text-[11px] font-semibold px-2 py-1 border rounded transition-colors ${
                selectedSize === size
                  ? 'bg-nike-black text-white border-nike-black'
                  : 'bg-white text-nike-black border-neutral-200 hover:border-nike-black'
              }`}
            >
              {size}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={handleAdd}
          className={`w-full text-white text-sm font-semibold py-2.5 px-4 rounded-full flex items-center justify-center gap-2 transition-colors ${
            justAdded
              ? 'bg-nike-green'
              : 'bg-nike-black hover:bg-neutral-800'
          }`}
        >
          {justAdded ? (
            <>
              <Check size={16} /> Added ({selectedSize})
            </>
          ) : (
            <>
              <ShoppingBag size={16} /> Add to Bag
            </>
          )}
        </button>
      </div>
    </article>
  );
}
