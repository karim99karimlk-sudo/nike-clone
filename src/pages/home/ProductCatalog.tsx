import { PRODUCTS } from '../../data/products';
import { useShop } from '../../context/ShopContext';
import { ProductCard } from './ProductCard';

const CATEGORIES = [
  'All',
  'Lifestyles',
  'Running',
  'Basketball',
  "Men's Shoes",
  "Women's Shoes",
];

export function ProductCatalog() {
  const {
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
  } = useShop();

  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesCategory =
      selectedCategory === 'All' || product.category === selectedCategory;
    const matchesQuery =
      !searchQuery.trim() ||
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.colorway.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  return (
    <section>
      <div className="flex flex-wrap justify-between items-end gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-white">
            {selectedCategory === 'All'
              ? 'Popular Right Now'
              : selectedCategory}
          </h2>
          {searchQuery && (
            <p className="text-sm text-neutral-400 mt-1">
              Showing results for "{searchQuery}" ({filteredProducts.length}) —{' '}
              <button
                type="button"
                className="underline font-semibold text-white"
                onClick={() => setSearchQuery('')}
              >
                Clear search
              </button>
            </p>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`px-4.5 py-2 rounded-full text-sm font-semibold transition-colors ${
                selectedCategory === category
                  ? 'bg-white text-[#0a0a0a]'
                  : 'bg-[#1c1c1e] text-neutral-300 border border-neutral-800 hover:bg-neutral-800 hover:text-white'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="text-center py-16 px-6 bg-[#141416] border border-neutral-800 rounded-xl mb-16">
          <h3 className="text-xl font-bold mb-2 text-white">
            No Nike products matched your filter
          </h3>
          <p className="text-neutral-400 max-w-md mx-auto mb-6">
            Try clearing your search query or switching to another category.
          </p>
          <button
            type="button"
            className="inline-flex items-center justify-center bg-white text-[#0a0a0a] font-semibold text-sm px-6 py-3.5 rounded-full hover:bg-neutral-200 transition-colors"
            onClick={() => {
              setSelectedCategory('All');
              setSearchQuery('');
            }}
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-8 mb-16">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}
