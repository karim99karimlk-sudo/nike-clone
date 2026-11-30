import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Check, ArrowRight } from 'lucide-react';
import { PRODUCTS, type Product } from '../data/products';
import { useShop } from '../context/ShopContext';

const CATEGORIES = [
  'All',
  'Lifestyle',
  'Running',
  'Basketball',
  "Men's Shoes",
  "Women's Shoes",
];

function ProductCard({ product }: { product: Product }) {
  const { addToCart, favorites, toggleFavorite } = useShop();
  const [selectedSize, setSelectedSize] = useState(product.sizes[2] || product.sizes[0]);
  const [justAdded, setJustAdded] = useState(false);

  const isFav = favorites.includes(product.id);

  const handleAdd = () => {
    addToCart(product, selectedSize);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <img src={product.image} alt={product.name} loading="lazy" />
        {product.badge && <span className="product-badge">{product.badge}</span>}
        <button
          type="button"
          className="product-fav-btn"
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

      <div className="product-meta">
        {product.badge && <span className="product-status">{product.badge}</span>}
        <h3 className="product-name">{product.name}</h3>
        <p className="product-category">
          {product.category} • {product.colorsCount} Colors
        </p>
        <div className="product-price-row">
          <span>${product.price.toFixed(2)}</span>
          {product.originalPrice && (
            <span className="product-original-price">
              ${product.originalPrice.toFixed(2)}
            </span>
          )}
        </div>
      </div>

      <div className="product-actions">
        <div className="size-selector-row" aria-label="Select Shoe Size">
          {product.sizes.slice(0, 5).map((size) => (
            <button
              key={size}
              type="button"
              className={`size-chip ${selectedSize === size ? 'selected' : ''}`}
              onClick={() => setSelectedSize(size)}
            >
              {size}
            </button>
          ))}
        </div>

        <button
          type="button"
          className={`add-bag-btn ${justAdded ? 'added' : ''}`}
          onClick={handleAdd}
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

export function HomePage() {
  const {
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    addToCart,
  } = useShop();

  const heroProduct = PRODUCTS[0]; // Nike Air Max Dn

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
    <main className="container">
      {/* Hero Banner */}
      <section className="hero">
        <div className="hero-banner">
          <div className="hero-content">
            <span className="hero-eyebrow">Feel The Unreal</span>
            <h1 className="hero-title">
              AIR MAX DN
              <br />
              DYNAMIC AIR
            </h1>
            <p className="hero-subtitle">
              Engineered with dual-chamber, four-tubed Nike Air units for unreal
              comfort, max bounce, and all-day street style.
            </p>
            <div className="hero-cta-group">
              <button
                type="button"
                className="btn-light"
                onClick={() => addToCart(heroProduct, 'US 10')}
              >
                <ShoppingBag size={18} /> Quick Add ($160)
              </button>
              <Link to="/checkout" className="btn-outline">
                View Bag & Checkout <ArrowRight size={17} />
              </Link>
              <Link to="/orders" className="btn-outline">
                Track Orders
              </Link>
            </div>
          </div>

          <div className="hero-visual">
            <img
              src={heroProduct.image}
              alt="Nike Air Max Dn Featured Sneaker"
            />
          </div>
        </div>
      </section>

      {/* Product Catalog & Category Filtering */}
      <section>
        <div className="section-header">
          <div>
            <h2 className="section-title">
              {selectedCategory === 'All'
                ? 'Popular Right Now'
                : selectedCategory}
            </h2>
            {searchQuery && (
              <p style={{ fontSize: '14px', color: '#707072', marginTop: '4px' }}>
                Showing results for "{searchQuery}" ({filteredProducts.length}) —{' '}
                <button
                  type="button"
                  style={{ textDecoration: 'underline', fontWeight: 600 }}
                  onClick={() => setSearchQuery('')}
                >
                  Clear search
                </button>
              </p>
            )}
          </div>

          <div className="category-pills">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                className={`category-pill ${
                  selectedCategory === category ? 'active' : ''
                }`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="empty-state" style={{ marginBottom: '64px' }}>
            <h3>No Nike products matched your filter</h3>
            <p>Try clearing your search query or switching to another category.</p>
            <button
              type="button"
              className="btn-primary"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="product-grid">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* Nike Membership / Student Project Route Banner */}
      <section className="member-callout">
        <div>
          <h3>BECOME A NIKE MEMBER</h3>
          <p>
            Sign up for free. Join the community to get fast checkout on{' '}
            <strong>/checkout</strong> and real-time package tracking on{' '}
            <strong>/orders</strong>.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <Link to="/checkout" className="btn-primary">
            Go to /checkout
          </Link>
          <Link to="/orders" className="btn-outline-dark">
            Go to /orders
          </Link>
        </div>
      </section>
    </main>
  );
}
