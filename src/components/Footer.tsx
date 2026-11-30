import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="bg-[#050505] border-t border-neutral-800/80 text-white pt-14 pb-9 mt-16">
      <div className="max-w-[1360px] mx-auto px-7">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-11">
          <div>
            <h4 className="font-display text-sm tracking-wider uppercase mb-3.5">
              Featured
            </h4>
            <ul className="space-y-2.5 text-[13px] text-neutral-400">
              <li><Link to="/" className="hover:text-white transition-colors">Air Max Dn</Link></li>
              <li><Link to="/" className="hover:text-white transition-colors">Air Force 1</Link></li>
              <li><Link to="/" className="hover:text-white transition-colors">Jordan 1 Retro</Link></li>
              <li><Link to="/" className="hover:text-white transition-colors">Pegasus Running</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm tracking-wider uppercase mb-3.5">
              Project Routes
            </h4>
            <ul className="space-y-2.5 text-[13px] text-neutral-400">
              <li><Link to="/" className="hover:text-white transition-colors">Home Storefront (/)</Link></li>
              <li><Link to="/checkout" className="hover:text-white transition-colors">Bag & Checkout (/checkout)</Link></li>
              <li><Link to="/orders" className="hover:text-white transition-colors">Order History (/orders)</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm tracking-wider uppercase mb-3.5">
              Help & Support
            </h4>
            <ul className="space-y-2.5 text-[13px] text-neutral-400">
              <li><Link to="/orders" className="hover:text-white transition-colors">Order Status</Link></li>
              <li><Link to="/checkout" className="hover:text-white transition-colors">Shipping & Delivery</Link></li>
              <li><Link to="/orders" className="hover:text-white transition-colors">Returns</Link></li>
              <li><Link to="/checkout" className="hover:text-white transition-colors">Payment Options</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm tracking-wider uppercase mb-3.5">
              About Nike Clone
            </h4>
            <ul className="space-y-2.5 text-[13px] text-neutral-400">
              <li><a href="#top" className="hover:text-white transition-colors">Student Front-End Project</a></li>
              <li><a href="#top" className="hover:text-white transition-colors">React + TypeScript + Tailwind CSS</a></li>
              <li><a href="#top" className="hover:text-white transition-colors">Multi-Page React Router</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-neutral-800 pt-6 flex flex-wrap justify-between gap-4 text-xs text-neutral-500">
          <span>© 2026 Nike Clone Student Project. Built with React, TypeScript, Tailwind CSS & Vite.</span>
          <div className="flex gap-5">
            <Link to="/" className="hover:text-white transition-colors">Guides</Link>
            <Link to="/checkout" className="hover:text-white transition-colors">Terms of Sale</Link>
            <Link to="/orders" className="hover:text-white transition-colors">Privacy Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
