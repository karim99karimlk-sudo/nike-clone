import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { ShoppingBag, Heart, Search, Package } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export function Navbar() {
  const {
    cartCount,
    orders,
    favorites,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
  } = useShop();
  const navigate = useNavigate();
  const location = useLocation();

  const handleCategoryClick = (cat: string) => {
    setSelectedCategory(cat);
    if (location.pathname !== '/') {
      navigate('/');
    }
  };

  return (
    <>
      {/* Top Jordan / Converse / Utility Bar */}
      <div className="utility-bar">
        <div className="container utility-inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <span style={{ fontWeight: 700, letterSpacing: '0.04em' }}>JORDAN</span>
            <span className="utility-divider">|</span>
            <span style={{ fontWeight: 600 }}>CONVERSE</span>
          </div>
          <div className="utility-links">
            <Link to="/">Find a Store</Link>
            <span className="utility-divider">|</span>
            <Link to="/orders">Track Orders ({orders.length})</Link>
            <span className="utility-divider">|</span>
            <Link to="/checkout">Checkout</Link>
            <span className="utility-divider">|</span>
            <span>Nike Member: Student Edition</span>
          </div>
        </div>
      </div>

      {/* Main Nike Navigation Bar */}
      <header className="navbar">
        <div className="container navbar-inner">
          {/* Nike Swoosh SVG Logo */}
          <Link
            to="/"
            className="swoosh-link"
            onClick={() => setSelectedCategory('All')}
            aria-label="Nike Home"
          >
            <svg
              aria-hidden="true"
              focusable="false"
              viewBox="0 0 24 24"
              width="62px"
              height="62px"
              fill="currentColor"
            >
              <path
                fill="currentColor"
                fillRule="evenodd"
                d="M21 8.719L7.836 14.303C6.74 14.768 5.818 15 5.075 15c-.836 0-1.445-.295-1.819-.884-.485-.76-.273-1.982.559-3.272.494-.754 1.122-1.446 1.734-2.108-.144.234-1.415 2.349-.025 3.345.275.2.666.298 1.147.298.386 0 .829-.063 1.316-.19L21 8.719z"
                clipRule="evenodd"
              />
            </svg>
          </Link>

          {/* Center Nav Links */}
          <nav className="nav-links" aria-label="Main Navigation">
            <button
              type="button"
              onClick={() => handleCategoryClick('All')}
              className={`nav-link ${
                location.pathname === '/' && selectedCategory === 'All' ? 'active' : ''
              }`}
            >
              New & Featured
            </button>
            <button
              type="button"
              onClick={() => handleCategoryClick("Men's Shoes")}
              className={`nav-link ${
                location.pathname === '/' && selectedCategory === "Men's Shoes"
                  ? 'active'
                  : ''
              }`}
            >
              Men
            </button>
            <button
              type="button"
              onClick={() => handleCategoryClick("Women's Shoes")}
              className={`nav-link ${
                location.pathname === '/' && selectedCategory === "Women's Shoes"
                  ? 'active'
                  : ''
              }`}
            >
              Women
            </button>
            <button
              type="button"
              onClick={() => handleCategoryClick('Running')}
              className={`nav-link ${
                location.pathname === '/' && selectedCategory === 'Running'
                  ? 'active'
                  : ''
              }`}
            >
              Running
            </button>
            <NavLink
              to="/checkout"
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              Checkout
            </NavLink>
            <NavLink
              to="/orders"
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              Orders
            </NavLink>
          </nav>

          {/* Right Search & Action Icons */}
          <div className="nav-actions">
            <div className="search-box">
              <Search size={18} color="#111" />
              <input
                type="text"
                placeholder="Search shoes..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (location.pathname !== '/') {
                    navigate('/');
                  }
                }}
              />
            </div>

            <Link
              to="/orders"
              className="icon-btn"
              title="Your Orders (/orders)"
              aria-label="Orders"
            >
              <Package size={21} />
              {orders.length > 0 && (
                <span className="badge-count">{orders.length}</span>
              )}
            </Link>

            <button
              type="button"
              className="icon-btn"
              title="Favorites"
              aria-label="Favorites"
              onClick={() => navigate('/')}
            >
              <Heart size={21} />
              {favorites.length > 0 && (
                <span className="badge-count">{favorites.length}</span>
              )}
            </button>

            <Link
              to="/checkout"
              className="icon-btn"
              title="Bag & Checkout (/checkout)"
              aria-label="Shopping Bag"
            >
              <ShoppingBag size={21} />
              {cartCount > 0 && <span className="badge-count">{cartCount}</span>}
            </Link>
          </div>
        </div>
      </header>

      {/* Promotional Ticker Bar */}
      <div className="promo-banner">
        <strong>Members: Free Shipping on Orders $150+</strong> — Use promo code{' '}
        <code>NIKE20</code> at checkout for 20% student discount.
        <Link to="/checkout">Go to Checkout</Link>
      </div>
    </>
  );
}
