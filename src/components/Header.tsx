import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Heart, User, Menu, X } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { ALL_PRODUCTS } from '../data/products';
import {
  ConverseIcon,
  JumpmanIcon,
  NikeBagIcon,
  SparkleSearchIcon,
  SwooshIcon,
} from './BrandIcons';

const NAV_ITEMS = [
  { label: 'Jordan', path: '/jordan' },
  { label: 'NikeSKIMS', path: '/nikeskims' },
  { label: 'Sportswear', path: '/sportswear' },
  { label: 'Gifts', path: '/gifts' },
];

export function Header() {
  const { cartCount, orders, favorites, searchQuery, setSearchQuery } = useShop();

  const navigate = useNavigate();
  const searchContainerRef = useRef<HTMLDivElement>(null);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);

  const trimmedQuery = searchQuery.trim().toLowerCase();
  const quickMatches = trimmedQuery
    ? ALL_PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(trimmedQuery) ||
          p.category.toLowerCase().includes(trimmedQuery) ||
          p.colorway.toLowerCase().includes(trimmedQuery)
      ).slice(0, 4)
    : [];

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        setSearchFocused(false);
        setMobileSearchOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(e.target as Node)
      ) {
        setSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    setSearchFocused(false);
    setMobileSearchOpen(false);
    navigate(q ? `/search?q=${encodeURIComponent(q)}` : '/search');
  };

  return (
    <>
      {/* 1. Desktop Top Utility Bar */}
      <div className="hidden lg:block bg-[#141416] text-xs font-medium text-neutral-300 border-b border-neutral-800/80">
        <div className="max-w-[1440px] mx-auto px-12 h-9 flex justify-between items-center">
          <div className="flex items-center gap-6">
            <Link
              to="/jordan"
              aria-label="Jordan"
              className="text-white hover:opacity-70 transition-opacity"
            >
              <JumpmanIcon className="w-6 h-6" />
            </Link>

            <Link
              to="/"
              aria-label="Converse"
              className="text-white hover:opacity-70 transition-opacity"
            >
              <ConverseIcon className="w-6 h-6" />
            </Link>
          </div>

          <div className="flex items-center gap-3 text-[12px] font-medium">
            <Link to="/search" className="hover:text-white transition-colors">
              Find a Store
            </Link>
            <span className="text-neutral-600">|</span>
            <Link to="/orders" className="hover:text-white transition-colors">
              Orders {orders.length > 0 && `(${orders.length})`}
            </Link>
            <span className="text-neutral-600">|</span>
            <Link to="/favorites" className="hover:text-white transition-colors">
              Favorites {favorites.length > 0 && `(${favorites.length})`}
            </Link>
            <span className="text-neutral-600">|</span>
            <Link to="/checkout" className="hover:text-white transition-colors">
              Checkout
            </Link>
          </div>
        </div>
      </div>

      {/* 2. Main Header Navigation Bar */}
      <header className="sticky top-0 z-50 bg-[#0a0a0a]/95 backdrop-blur-md border-b border-neutral-800">
        <div className="max-w-[1440px] mx-auto px-5 lg:px-12 h-16 flex items-center justify-between gap-4">
          <Link
            to="/"
            className="flex items-center shrink-0 hover:opacity-70 transition-opacity text-white"
            aria-label="Nike Home"
          >
            <SwooshIcon />
          </Link>

          <nav
            className="hidden lg:flex items-center justify-center gap-6 xl:gap-7"
            aria-label="Main Navigation"
          >
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.label}
                to={item.path}
                className={({ isActive }) =>
                  `text-[15px] font-medium py-5 border-b-2 transition-colors whitespace-nowrap ${
                    isActive
                      ? 'border-white text-white'
                      : 'border-transparent text-neutral-300 hover:text-white hover:border-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2.5">
            {/* Desktop Search + Autocomplete */}
            <div ref={searchContainerRef} className="relative hidden lg:block">
              <form
                onSubmit={handleSearchSubmit}
                className="flex items-center bg-[#1c1c1e] hover:bg-[#27272a] focus-within:bg-[#27272a] border border-neutral-800 rounded-full px-3.5 py-2 w-48 xl:w-56 transition-colors"
              >
                <SparkleSearchIcon className="w-5 h-5 text-white shrink-0" />
                <input
                  type="text"
                  placeholder="Search"
                  aria-label="Search products"
                  className="bg-transparent border-none outline-none text-[15px] font-medium w-full ml-2.5 text-white placeholder:text-neutral-400"
                  value={searchQuery}
                  onFocus={() => setSearchFocused(true)}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setSearchFocused(true);
                  }}
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="text-neutral-400 hover:text-white ml-1"
                  >
                    <X size={15} />
                  </button>
                )}
              </form>

              {searchFocused && trimmedQuery.length > 0 && (
                <div className="absolute right-0 mt-2 w-80 bg-[#141416] border border-neutral-800 rounded-2xl shadow-2xl overflow-hidden z-50">
                  {quickMatches.length === 0 ? (
                    <div className="p-4 text-sm text-neutral-400">
                      No matches for &ldquo;{searchQuery}&rdquo;
                    </div>
                  ) : (
                    <>
                      <ul className="divide-y divide-neutral-800/80">
                        {quickMatches.map((product) => (
                          <li key={product.id}>
                            <Link
                              to={`/product/${product.id}`}
                              onClick={() => setSearchFocused(false)}
                              className="flex items-center gap-3 p-3 hover:bg-neutral-800/70 transition-colors"
                            >
                              <img
                                src={product.image}
                                alt={product.name}
                                className="w-12 h-12 rounded-md object-cover bg-[#f5f5f5] shrink-0"
                              />
                              <div className="min-w-0 flex-1">
                                <p className="text-xs font-bold text-white truncate">
                                  {product.name}
                                </p>
                                <p className="text-xs text-neutral-400">
                                  ${product.price.toFixed(2)} • {product.category}
                                </p>
                              </div>
                            </Link>
                          </li>
                        ))}
                      </ul>
                      <Link
                        to={`/search?q=${encodeURIComponent(searchQuery.trim())}`}
                        onClick={() => setSearchFocused(false)}
                        className="block text-center text-xs font-bold uppercase tracking-wider py-3 bg-[#1c1c1e] text-white hover:bg-neutral-800 transition-colors border-t border-neutral-800"
                      >
                        View all results →
                      </Link>
                    </>
                  )}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setMobileSearchOpen((prev) => !prev)}
              className="lg:hidden w-10 h-10 rounded-full flex items-center justify-center hover:bg-neutral-800 transition-colors"
              aria-label="Toggle Search"
              aria-expanded={mobileSearchOpen}
            >
              <SparkleSearchIcon className="w-6 h-6 text-white" />
            </button>

            <Link
              to="/orders"
              className="lg:hidden relative w-10 h-10 rounded-full flex items-center justify-center hover:bg-neutral-800 transition-colors"
              title="Orders & Account"
              aria-label="Account and Orders"
            >
              <User size={22} strokeWidth={1.75} className="text-white" />
            </Link>

            <Link
              to="/favorites"
              className="hidden lg:flex relative w-10 h-10 rounded-full items-center justify-center hover:bg-neutral-800 transition-colors"
              title="Favorites"
              aria-label="Favorites"
            >
              <Heart size={22} strokeWidth={1.75} className="text-white" />
              {favorites.length > 0 && (
                <span className="absolute top-1 right-1 bg-white text-[#0a0a0a] text-[9px] font-bold min-w-[16px] h-[16px] rounded-full flex items-center justify-center px-1">
                  {favorites.length}
                </span>
              )}
            </Link>

            <Link
              to="/checkout"
              className="relative w-10 h-10 rounded-full flex items-center justify-center hover:bg-neutral-800 transition-colors"
              title="Bag & Checkout"
              aria-label="Shopping Bag"
            >
              <NikeBagIcon count={cartCount} />
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden w-10 h-10 rounded-full flex items-center justify-center hover:bg-neutral-800 transition-colors"
              aria-label="Open Menu"
              aria-expanded={mobileMenuOpen}
            >
              <Menu size={24} strokeWidth={1.75} className="text-white" />
            </button>
          </div>
        </div>

        {mobileSearchOpen && (
          <div className="lg:hidden px-5 pb-3 pt-1 bg-[#0a0a0a] border-t border-neutral-800">
            <form
              onSubmit={handleSearchSubmit}
              className="flex items-center bg-[#1c1c1e] rounded-full px-4 py-2 border border-neutral-800"
            >
              <SparkleSearchIcon className="w-5 h-5 text-white shrink-0" />
              <input
                type="text"
                autoFocus
                placeholder="Search sneakers..."
                aria-label="Search sneakers"
                className="bg-transparent border-none outline-none text-sm font-medium w-full ml-2.5 text-white placeholder:text-neutral-400"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="text-xs font-semibold text-neutral-400 ml-2"
                >
                  Clear
                </button>
              )}
            </form>
          </div>
        )}
      </header>

      {/* 3. Mobile Slide-Over Drawer Menu */}
      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-50 lg:hidden flex justify-end"
        >
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-[2px]"
            onClick={() => setMobileMenuOpen(false)}
          />

          <div className="relative w-[300px] max-w-[85vw] bg-[#141416] text-white h-full shadow-2xl border-l border-neutral-800 flex flex-col justify-between overflow-y-auto p-6">
            <div>
              <div className="flex justify-end mb-4">
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-neutral-800 text-white"
                  aria-label="Close Menu"
                >
                  <X size={22} />
                </button>
              </div>

              <nav className="flex flex-col gap-4">
                {NAV_ITEMS.map((item) => (
                  <NavLink
                    key={item.label}
                    to={item.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between text-left text-xl font-medium text-white py-1 hover:opacity-70"
                  >
                    <span>{item.label}</span>
                    <span className="text-neutral-500 text-lg">›</span>
                  </NavLink>
                ))}
              </nav>

              <div className="mt-8 pt-6 border-t border-neutral-800 flex flex-col gap-4">
                <Link
                  to="/jordan"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 text-base font-medium text-white"
                >
                  <span>Jordan</span>
                </Link>
                <Link
                  to="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 text-base font-medium text-white"
                >
                  <span>Converse</span>
                </Link>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-neutral-800 flex flex-col gap-3 text-sm font-medium text-neutral-300">
              <NavLink
                to="/favorites"
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-white"
              >
                Favorites ({favorites.length})
              </NavLink>
              <NavLink
                to="/checkout"
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-white"
              >
                Bag & Checkout ({cartCount})
              </NavLink>
              <NavLink
                to="/orders"
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-white"
              >
                Orders ({orders.length})
              </NavLink>
              <Link
                to="/search"
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-white"
              >
                Search Catalog
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
