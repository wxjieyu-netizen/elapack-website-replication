import { Link } from "react-router-dom";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <p className="footer-slogan" aria-hidden="true">
          Made to be <strong>kept.</strong>
        </p>
        <div className="footer-grid">
          <div className="footer-brand">
            <Logo />
            <p className="footer-desc">
              Crafting premium packaging solutions for global luxury brands.
              From creative design to precision production — one partner, end
              to end.
            </p>
            <div className="footer-badges">
              <span className="footer-badge">Material Options</span>
              <span className="footer-badge">Global Shipping</span>
              <span className="footer-badge">ISO 9001 certified</span>
            </div>
          </div>

          <div className="footer-col">
            <h4 className="footer-heading">Navigate</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/products/">Products</Link></li>
              <li><Link to="/industries/">Industries</Link></li>
              <li><Link to="/solutions/">Solutions</Link></li>
              <li><Link to="/about/">About Us</Link></li>
              <li><Link to="/news/">News</Link></li>
              <li><Link to="/contact/">Contact</Link></li>
              <li><Link to="/privacy/">Privacy Policy</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="footer-heading">Products</h4>
            <ul>
              <li><Link to="/pouches-bags/">Pouches & Bags</Link></li>
              <li><Link to="/boxes/">Boxes</Link></li>
              <li><Link to="/sets/">Complete Packaging Sets</Link></li>
              <li><Link to="/products/?category=Retail%20Display%20Props">Retail Display Props</Link></li>
              <li><Link to="/ribbons-accessories/">Ribbons & Accessories</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="footer-heading">Contact</h4>
            <ul className="footer-contact">
              <li>
                <span className="footer-label">Phone</span>
                <a href="tel:+8618626352096">+86 186 2635 2096</a>
              </li>
              <li>
                <span className="footer-label">Email</span>
                <a href="mailto:tina@elapack.com">tina@elapack.com</a>
              </li>
              <li>
                <span className="footer-label">WhatsApp</span>
                <a href="https://wa.me/8618626352096">+86 186 2635 2096</a>
              </li>
              <li>
                <span className="footer-label">Location</span>
                <span>Wuxi, Jiangsu, China</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} ELAPACK. All rights reserved.
            ELAPACK™ is a trademark of Wuxi Magic Packaging Co., Ltd.
          </p>
          <p className="footer-locale">Serving Europe & North America · English</p>
        </div>
      </div>
    </footer>
  );
}
