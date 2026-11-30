import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <h4>Featured</h4>
            <ul>
              <li><Link to="/">Air Max Dn</Link></li>
              <li><Link to="/">Air Force 1</Link></li>
              <li><Link to="/">Jordan 1 Retro</Link></li>
              <li><Link to="/">Pegasus Running</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Project Routes</h4>
            <ul>
              <li><Link to="/">Home Storefront (/)</Link></li>
              <li><Link to="/checkout">Bag & Checkout (/checkout)</Link></li>
              <li><Link to="/orders">Order History (/orders)</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Help & Support</h4>
            <ul>
              <li><Link to="/orders">Order Status</Link></li>
              <li><Link to="/checkout">Shipping & Delivery</Link></li>
              <li><Link to="/orders">Returns</Link></li>
              <li><Link to="/checkout">Payment Options</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>About Nike Clone</h4>
            <ul>
              <li><a href="#top">Student Front-End Project</a></li>
              <li><a href="#top">React + TypeScript + Vite</a></li>
              <li><a href="#top">Multi-Page React Router</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Nike Clone Student Project. Built with React, TypeScript & Vite.</span>
          <div style={{ display: 'flex', gap: '20px' }}>
            <Link to="/">Guides</Link>
            <Link to="/checkout">Terms of Sale</Link>
            <Link to="/orders">Privacy Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
