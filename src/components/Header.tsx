import { useState } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { Heart, User, Menu, X } from 'lucide-react';
import { useShop } from '../context/ShopContext';

const NAV_ITEMS = [
  { label: 'Cyber Monday', category: 'All' },
  { label: 'Men', category: "Men's Shoes" },
  { label: 'Women', category: "Women's Shoes" },
  { label: 'Kids', category: 'Kids' },
  { label: 'Jordan', category: 'Jordan' },
  { label: 'NikeSKIMS', category: 'NikeSKIMS' },
  { label: 'Sportswear', category: 'Sportswear' },
  { label: 'Gifts', category: 'Gifts' },
];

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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  const handleCategoryClick = (cat: string) => {
    setSelectedCategory(cat);
    setMobileMenuOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
    }
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    if (location.pathname !== '/') {
      navigate('/');
    }
  };

  return (
    <>
      {/* 1. Desktop Top Utility Bar */}
      <div className="hidden lg:block bg-[#F5F5F5] text-xs font-medium text-[#111111]">
        <div className="max-w-[1440px] mx-auto px-12 h-9 flex justify-between items-center">
          {/* Left: Jordan & Converse Logos */}
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => handleCategoryClick('Jordan')}
              aria-label="Jordan"
              className="hover:opacity-60 transition-opacity"
            >
              {/* Jordan Jumpman SVG */}
              <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" role="img" width="24px" height="24px" fill="none"><path fill="currentColor" fill-rule="evenodd" d="M13.182 3.733c-.012-.039-.012-.039-.012-.072a.966.966 0 01.922-1.007.97.97 0 011.007.922.964.964 0 01-.917 1.007c-.027.004-.062 0-.101 0-.016.004-.04.004-.056.022-.056.084.14.073-.005.44 0 0 0 .038-.012.077-.012.14-.08.562-.096.793.029.04.04.05.029.13a6.003 6.003 0 01-.09.534c-.04.14-.096.174-.147.202-.073.298-.095.545-.281.905-.022.276-.045.35-.106.484-.017.4.01.46-.281 1.101-.08.3-.017.507.05.821.068.321.276.461.298.793.05.771.017 1.305-.163 1.907l.135.348c.18.084.618.326.36.675.343.19.865.394 1.28.781.176.147.35.315.513.5.316.057.276.08.506.231.675.438 1.749 1.304 2.373 1.906.112.067.147.112.236.163.01.023.017.034.01.04-.026.072-.026.072-.06.14.039.04.095.073.134.107.04.005.04-.006.096-.017.079.073.18.135.214.135.106-.022.084-.005.185-.1.029-.035.084 0 .084 0 .04-.04.113-.119.214-.176.079-.045.23-.045.23-.045.052.006.04.051.029.073-.057.023-.18.057-.247.108-.152.14-.276.353-.276.353.299-.033.484.045.719.023.136-.005.237.006.377-.09 0 0 .14-.096.265-.14.118-.05.23-.017.33.062.069.084.119.084 0 .196-.044.045-.1.096-.18.17-.133.123-.313.291-.5.432a3.11 3.11 0 01-.527.315c-.338.23-.26.174-.523.394-.03.022-.124.078-.163.106-.107.062-.135.006-.197-.118 0 0-.028-.045-.08-.14-.05-.107-.09-.23-.072-.23-.062-.007-.331-.344-.331-.41-.063-.013-.304-.26-.31-.31l-.214-.18c-.253.044-.31-.113-.961-.608-.08-.006-.197-.05-.36-.174-.298-.253-1.007-.815-1.124-.883-.13-.067-.281-.134-.383-.214-.146-.022-.218-.05-.298-.067-.08-.022-.14-.057-.326-.079-.303-.045-.618-.18-.911-.337-.14-.073-.264-.107-.382-.169-.27-.124-.506-.236-.686-.28a2.148 2.148 0 01-.568-.226c-.061-.034-.095-.06-.134-.073-.09-.022-.153.006-.192.022-.23.108-.438.203-.636.31-.18.09-.348.186-.528.286a7.971 7.971 0 01-.534.254s-.534.253-.832.348c-.26.197-.787.546-1.107.715-.158.073-.467.252-.608.292-.08.061-.371.258-.596.421-.18.124-.31.231-.31.231-.106.084-.101.13-.28.045a1.491 1.491 0 00-.13.096c-.14.095-.146.073-.202.067-.101.08-.113.04-.197.13-.061.084 0 .061-.118.106-.028.006-.04.04-.057.056-.094.073-.1.293-.325.304-.135.09-.107.203-.197.191 0 .102-.18.23-.214.23-.292.096-.304-.118-.646.035-.045.016-.113.072-.197.084-.152.022-.332-.006-.444-.102a1.93 1.93 0 01-.326-.398c-.051-.13-.017-.208.163-.332.073-.045.084-.079.208-.084.06-.024.045.01.15-.024.064-.016.064-.005.193-.005.028-.017.067-.022.124-.045.1-.034.196-.062.196-.062s.028-.023.124-.01c.078-.035.169-.08.214-.097-.012-.124.005-.124.06-.174.08-.062.09-.05.148-.01.022-.007.039-.013.027-.035-.01-.073-.061-.107-.045-.247-.022-.057-.061-.129-.05-.174.01-.045.028-.069.056-.079.029-.012.045.006.057.022.028.034.05.135.05.135.006.118.04.26.152.18.067-.062.084-.242.214-.203l.096.085c.084-.073.084-.073.14-.107 0 0-.08-.073-.012-.135.045-.039.108-.067.208-.175.276-.292.422-.42.714-.657a6.811 6.811 0 011.699-.939c.146-.174.28-.286.585-.304.377-.606 1.085-1.136 1.248-1.22.134-.23.19-.208.365-.247.135-.107.175-.107.23-.214.063-.23-.112-.86.383-.877.112-.146.078-.112.196-.248a2.19 2.19 0 01-.118-.5c-.005-.016-.196-.157-.13-.332a2.33 2.33 0 01-.268-.432.202.202 0 01-.063-.012c-.022-.005-.055-.005-.09-.005-.078.196-.163.208-.303.253-.26.512-.35.731-1.046 1.142-.28.298-.382.64-.382.634a.46.46 0 00-.012.321c-.045.107-.027.124-.027.124.01.045.056.106.106.112.079.023.169.023.158.118-.011.113-.163.09-.237.073-.275-.05-.185-.23-.365-.174-.141.085-.196.348-.416.31-.028-.023-.017-.074.006-.119.028-.06.084-.118.056-.14-.146.04-.433.123-.433.123-.135.04-.281-.039-.147-.124.063-.022.153-.05.265-.118 0 0 .062-.072-.057-.039a1.144 1.144 0 01-.416.045s-.257-.039-.292-.056c-.028-.022-.061-.107.017-.1a2.71 2.71 0 00.563-.068c.095-.035.28-.14.382-.186 0 0 .113-.157.18-.19.107-.114.19-.18.28-.299.09-.18.192-.46.5-.906a4.16 4.16 0 01.535-.646s.062-.338.343-.573c.063-.14.157-.31.259-.462a1.7 1.7 0 00.106-.168c.09-.13.186-.377.518-.41 0 0 .147-.102.197-.175.084-.073.074-.186.14-.259-.106-.106-.365-.309-.382-.573a.85.85 0 01.265-.692c.196-.185.398-.275.646-.258.309.055.366.157.455.258.09.101.13.04.163.146.259.073.248.045.237.236.045.057.106.108.1.214.085-.175.108-.208.344-.399.062-.157.1-.315.15-.478.052-.146.114-.298.154-.41-.04-.326.06-.377.196-.664-.022-.039-.016-.05-.006-.112.057-.192.136-.433.186-.596 0 0 .017-.063.085-.063.06-.202.157-.579.179-.663.062-.208.029-.287-.01-.41-.012-.04-.006-.09-.03-.136a5.483 5.483 0 01-.19-.41c-.028-.073-.08-.354-.08-.354-.004-.062-.004-.09-.004-.09z" clip-rule="evenodd"></path></svg>
            </button>

            <button
              type="button"
              onClick={() => handleCategoryClick('All')}
              aria-label="Converse"
              className="hover:opacity-60 transition-opacity"
            >
              {/* Converse Star Chevron SVG */}
              <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" role="img" width="24px" height="24px" fill="none"><path fill="currentColor" fill-rule="evenodd" d="M8.045 10.99V7.73L6.19 10.37 3.115 9.35l1.94 2.64-1.905 2.64 3.045-1.005 1.855 2.64v-3.26l3.11-1.02-3.115-.995zm12.84 1.02l-6.82 7.49H8.21l6.825-7.49L8.21 4.5h5.856l6.819 7.51z" clip-rule="evenodd"></path></svg>
            </button>
          </div>

          {/* Right: Utility Links */}
          <div className="flex items-center gap-3 text-[12px] font-medium">
            <Link to="/" className="hover:text-neutral-500 transition-colors">
              Find a Store
            </Link>
            <span className="text-neutral-400">|</span>
            <Link to="/orders" className="hover:text-neutral-500 transition-colors">
              Help {orders.length > 0 && `(${orders.length})`}
            </Link>
            <span className="text-neutral-400">|</span>
            <Link to="/checkout" className="hover:text-neutral-500 transition-colors">
              Join Us
            </Link>
            <span className="text-neutral-400">|</span>
            <Link to="/orders" className="hover:text-neutral-500 transition-colors">
              Sign In
            </Link>
          </div>
        </div>
      </div>

      {/* 2. Main Header Navigation Bar */}
      <header className="sticky top-0 z-50 bg-white border-b border-neutral-100">
        <div className="max-w-[1440px] mx-auto px-5 lg:px-12 h-16 flex items-center justify-between gap-4">
          {/* Left: Nike Swoosh Logo */}
          <Link
            to="/"
            className="flex items-center shrink-0 hover:opacity-70 transition-opacity"
            onClick={() => setSelectedCategory('All')}
            aria-label="Nike Home"
          >
            <svg
              aria-hidden="true"
              focusable="false"
              viewBox="0 0 24 24"
              className="w-[80px] h-[80px] text-[#111111]"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M21 8.719L7.836 14.303C6.74 14.768 5.818 15 5.075 15c-.836 0-1.445-.295-1.819-.884-.485-.76-.273-1.982.559-3.272.494-.754 1.122-1.446 1.734-2.108-.144.234-1.415 2.349-.025 3.345.275.2.666.298 1.147.298.386 0 .829-.063 1.316-.19L21 8.719z"
                clipRule="evenodd"
              />
            </svg>
          </Link>

          {/* Center: Desktop Navigation Links */}
          <nav
            className="hidden lg:flex items-center justify-center gap-6 xl:gap-7"
            aria-label="Main Navigation"
          >
            {NAV_ITEMS.map((item) => {
              const isActive =
                location.pathname === '/' && selectedCategory === item.category;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleCategoryClick(item.category)}
                  className={`text-[15px] font-medium py-5 border-b-2 transition-colors whitespace-nowrap ${
                    isActive
                      ? 'border-[#111111] text-[#111111]'
                      : 'border-transparent text-[#111111] hover:border-[#111111]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right: Search & Action Icons */}
          <div className="flex items-center gap-1.5 sm:gap-2.5">
            {/* Desktop Pill Search Input */}
            <div className="hidden lg:flex items-center bg-[#F5F5F5] hover:bg-[#E5E5E5] focus-within:bg-[#E5E5E5] rounded-full px-3.5 py-2 w-44 xl:w-48 transition-colors">
              <SparkleSearchIcon className="w-5 h-5 text-[#111111] shrink-0" />
              <input
                type="text"
                placeholder="Search"
                className="bg-transparent border-none outline-none text-[15px] font-medium w-full ml-2.5 text-[#111111] placeholder:text-[#707072]"
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
              />
            </div>

            {/* Mobile Search Toggle Button */}
            <button
              type="button"
              onClick={() => setMobileSearchOpen((prev) => !prev)}
              className="lg:hidden w-10 h-10 rounded-full flex items-center justify-center hover:bg-[#F5F5F5] transition-colors"
              aria-label="Toggle Search"
            >
              <SparkleSearchIcon className="w-6 h-6 text-[#111111]" />
            </button>

            {/* Mobile Profile / Orders Icon */}
            <Link
              to="/orders"
              className="lg:hidden relative w-10 h-10 rounded-full flex items-center justify-center hover:bg-[#F5F5F5] transition-colors"
              title="Orders & Account"
              aria-label="Account and Orders"
            >
              <User size={22} strokeWidth={1.75} className="text-[#111111]" />
            </Link>

            {/* Desktop Favorites Heart Icon */}
            <button
              type="button"
              className="hidden lg:flex relative w-10 h-10 rounded-full items-center justify-center hover:bg-[#F5F5F5] transition-colors"
              title="Favorites"
              aria-label="Favorites"
              onClick={() => navigate('/')}
            >
              <Heart size={22} strokeWidth={1.75} className="text-[#111111]" />
              {favorites.length > 0 && (
                <span className="absolute top-1 right-1 bg-[#111111] text-white text-[9px] font-bold min-w-[16px] h-[16px] rounded-full flex items-center justify-center px-1">
                  {favorites.length}
                </span>
              )}
            </button>

            {/* Shopping Bag with Centered Count Inside Icon */}
            <Link
              to="/checkout"
              className="relative w-10 h-10 rounded-full flex items-center justify-center hover:bg-[#F5F5F5] transition-colors"
              title="Bag & Checkout"
              aria-label="Shopping Bag"
            >
              <NikeBagIcon count={cartCount} />
            </Link>

            {/* Mobile Hamburger Menu Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden w-10 h-10 rounded-full flex items-center justify-center hover:bg-[#F5F5F5] transition-colors"
              aria-label="Open Menu"
            >
              <Menu size={24} strokeWidth={1.75} className="text-[#111111]" />
            </button>
          </div>
        </div>

        {/* Expandable Mobile Search Bar */}
        {mobileSearchOpen && (
          <div className="lg:hidden px-5 pb-3 pt-1 bg-white border-t border-neutral-100">
            <div className="flex items-center bg-[#F5F5F5] rounded-full px-4 py-2">
              <SparkleSearchIcon className="w-5 h-5 text-[#111111] shrink-0" />
              <input
                type="text"
                autoFocus
                placeholder="Search"
                className="bg-transparent border-none outline-none text-sm font-medium w-full ml-2.5 text-[#111111] placeholder:text-[#707072]"
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="text-xs font-semibold text-neutral-500 ml-2"
                >
                  Clear
                </button>
              )}
            </div>
          </div>
        )}
      </header>

      {/* 3. Promotional Ticker Bar */}
      <div className="bg-[#F5F5F5] border-b border-neutral-200 text-center py-2.5 px-4 text-[13px] text-[#111111]">
        <strong className="font-semibold">Members: Free Shipping on Orders $150+</strong> — Use promo code{' '}
        <code className="bg-white px-1.5 py-0.5 rounded border border-neutral-300 font-semibold">
          NIKE20
        </code>{' '}
        at checkout for 20% student discount.
        <Link to="/checkout" className="underline font-semibold ml-2 hover:text-neutral-500">
          Go to Checkout
        </Link>
      </div>

      {/* 4. Mobile Slide-Over Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex justify-end">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-[1px]"
            onClick={() => setMobileMenuOpen(false)}
          />

          {/* Drawer Content */}
          <div className="relative w-[300px] max-w-[85vw] bg-white h-full shadow-xl flex flex-col justify-between overflow-y-auto p-6">
            <div>
              <div className="flex justify-end mb-4">
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-[#F5F5F5]"
                  aria-label="Close Menu"
                >
                  <X size={22} />
                </button>
              </div>

              {/* Mobile Categories */}
              <nav className="flex flex-col gap-4">
                {NAV_ITEMS.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => handleCategoryClick(item.category)}
                    className="flex items-center justify-between text-left text-xl font-medium text-[#111111] py-1 hover:opacity-70"
                  >
                    <span>{item.label}</span>
                    <span className="text-neutral-400 text-lg">›</span>
                  </button>
                ))}
              </nav>

              {/* Brand Links */}
              <div className="mt-8 pt-6 border-t border-neutral-200 flex flex-col gap-4">
                <button
                  type="button"
                  onClick={() => handleCategoryClick('Jordan')}
                  className="flex items-center gap-3 text-base font-medium text-[#111111]"
                >
                  <span>Jordan</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleCategoryClick('All')}
                  className="flex items-center gap-3 text-base font-medium text-[#111111]"
                >
                  <span>Converse</span>
                </button>
              </div>
            </div>

            {/* Bottom Utility Links */}
            <div className="mt-8 pt-6 border-t border-neutral-200 flex flex-col gap-3 text-sm font-medium text-[#111111]">
              <NavLink
                to="/checkout"
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-neutral-500"
              >
                Bag & Checkout ({cartCount})
              </NavLink>
              <NavLink
                to="/orders"
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-neutral-500"
              >
                Orders ({orders.length})
              </NavLink>
              <Link
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-neutral-500"
              >
                Find a Store
              </Link>
              <Link
                to="/orders"
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-neutral-500"
              >
                Help
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

/* Custom Sparkle Magnifying Glass Icon matching Nike Search */
function SparkleSearchIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <circle cx="10.5" cy="11.5" r="6.5" />
      <path d="M15.5 16.5L20 21" />
      {/* Top-right 4-point sparkle */}
      <path
        d="M18.5 3.5L19.1 5.4L21 6L19.1 6.6L18.5 8.5L17.9 6.6L16 6L17.9 5.4L18.5 3.5Z"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  );
}

/* Custom Nike Tote Bag Icon with centered item count */
function NikeBagIcon({ count }: { count: number }) {
  return (
    <div className="relative flex items-center justify-center w-6 h-6 text-[#111111]">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-6 h-6"
      >
        <path d="M8.5 8V6.5C8.5 4.84315 9.84315 3.5 11.5 3.5H12.5C14.1569 3.5 15.5 4.84315 15.5 6.5V8" />
        <path d="M5.5 8.5H18.5L19.2 18.5C19.3 19.9 18.2 21 16.8 21H7.2C5.8 21 4.7 19.9 4.8 18.5L5.5 8.5Z" />
      </svg>
      {count > 0 && (
        <span className="absolute top-[10.5px] text-[9px] font-bold leading-none tracking-tighter">
          {count > 99 ? '99+' : count}
        </span>
      )}
    </div>
  );
}

export default Header;