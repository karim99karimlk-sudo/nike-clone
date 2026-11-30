import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { ShoppingBag, Heart, Search, Package } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export function Header() {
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

  const navLinkClass = (isActive: boolean) =>
    `text-[15px] font-semibold py-5 border-b-2 transition-colors ${
      isActive
        ? 'border-nike-black text-nike-black'
        : 'border-transparent text-nike-black hover:border-nike-black'
    }`;

  return (
    <>
      {/* Top Jordan / Converse / Utility Bar */}
      <div className="hidden sm:block bg-nike-light text-xs font-medium py-2">
        <div className="max-w-[1360px] mx-auto px-7 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <span className="font-bold tracking-wider">JORDAN</span>
            <span className="text-neutral-300">|</span>
            <span className="font-semibold">CONVERSE</span>
          </div>
          <div className="flex items-center gap-3.5">
            <Link to="/" className="hover:text-nike-gray transition-colors">
              Find a Store
            </Link>
            <span className="text-neutral-300">|</span>
            <Link to="/orders" className="hover:text-nike-gray transition-colors">
              Track Orders ({orders.length})
            </Link>
            <span className="text-neutral-300">|</span>
            <Link to="/checkout" className="hover:text-nike-gray transition-colors">
              Checkout
            </Link>
            <span className="text-neutral-300">|</span>
            <span className="text-nike-gray">Nike Member: Student Edition</span>
          </div>
        </div>
      </div>

      {/* Main Nike Header Navigation Bar */}
      <header className="sticky top-0 z-50 bg-white border-b border-neutral-200">
        <div className="max-w-[1360px] mx-auto px-7 h-16 flex items-center justify-between gap-5">
          {/* Nike Swoosh SVG Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 hover:opacity-70 transition-opacity"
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
          <nav className="flex items-center gap-4 md:gap-7 overflow-x-auto" aria-label="Main Navigation">
            <button
              type="button"
              onClick={() => handleCategoryClick('All')}
              className={navLinkClass(location.pathname === '/' && selectedCategory === 'All')}
            >
              New & Featured
            </button>
            <button
              type="button"
              onClick={() => handleCategoryClick("Men's Shoes")}
              className={navLinkClass(location.pathname === '/' && selectedCategory === "Men's Shoes")}
            >
              Men
            </button>
            <button
              type="button"
              onClick={() => handleCategoryClick("Women's Shoes")}
              className={navLinkClass(location.pathname === '/' && selectedCategory === "Women's Shoes")}
            >
              Women
            </button>
            <button
              type="button"
              onClick={() => handleCategoryClick('Running')}
              className={navLinkClass(location.pathname === '/' && selectedCategory === 'Running')}
            >
              Running
            </button>
            <NavLink to="/checkout" className={({ isActive }) => navLinkClass(isActive)}>
              Checkout
            </NavLink>
            <NavLink to="/orders" className={({ isActive }) => navLinkClass(isActive)}>
              Orders
            </NavLink>
          </nav>

          {/* Right Search & Action Icons */}
          <div className="flex items-center gap-2.5">
            <div className="hidden md:flex items-center bg-nike-light focus-within:bg-neutral-200/80 rounded-full px-3.5 py-2 w-48 focus-within:w-56 transition-all">
              <Search size={18} className="text-nike-black shrink-0" />
              <input
                type="text"
                placeholder="Search shoes..."
                className="bg-transparent border-none outline-none text-sm font-medium w-full ml-2 text-nike-black placeholder:text-nike-gray"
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
              className="relative w-10 h-10 rounded-full flex items-center justify-center hover:bg-nike-light transition-colors"
              title="Your Orders (/orders)"
              aria-label="Orders"
            >
              <Package size={21} />
              {orders.length > 0 && (
                <span className="absolute top-0.5 right-0.5 bg-nike-black text-white text-[10px] font-bold min-w-[18px] h-[18px] rounded-full flex items-center justify-center px-1">
                  {orders.length}
                </span>
              )}
            </Link>

            <button
              type="button"
              className="relative w-10 h-10 rounded-full flex items-center justify-center hover:bg-nike-light transition-colors"
              title="Favorites"
              aria-label="Favorites"
              onClick={() => navigate('/')}
            >
              <Heart size={21} />
              {favorites.length > 0 && (
                <span className="absolute top-0.5 right-0.5 bg-nike-black text-white text-[10px] font-bold min-w-[18px] h-[18px] rounded-full flex items-center justify-center px-1">
                  {favorites.length}
                </span>
              )}
            </button>

            <Link
              to="/checkout"
              className="relative w-10 h-10 rounded-full flex items-center justify-center hover:bg-nike-light transition-colors"
              title="Bag & Checkout (/checkout)"
              aria-label="Shopping Bag"
            >
              <ShoppingBag size={21} />
              {cartCount > 0 && (
                <span className="absolute top-0.5 right-0.5 bg-nike-black text-white text-[10px] font-bold min-w-[18px] h-[18px] rounded-full flex items-center justify-center px-1">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </header>

      {/* Promotional Ticker Bar */}
      <div className="bg-nike-light border-b border-neutral-200 text-center py-2.5 px-4 text-[13px]">
        <strong className="font-semibold">Members: Free Shipping on Orders $150+</strong> — Use promo code{' '}
        <code className="bg-white px-1.5 py-0.5 rounded border border-neutral-300 font-semibold">
          NIKE20
        </code>{' '}
        at checkout for 20% student discount.
        <Link to="/checkout" className="underline font-semibold ml-2 hover:text-nike-gray">
          Go to Checkout
        </Link>
      </div>
    </>
  );
}

export default Header;
