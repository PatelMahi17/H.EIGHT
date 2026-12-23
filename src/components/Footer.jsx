import { Link } from 'react-router-dom'
import h8 from '../assets/h8.png'
function Footer() {
  return (
    <footer className="site-footer">
      <div className="container-fluid section-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="footer-brand-row">
              <img src={h8} alt="H. eight logo" className="footer-logo" />
             <div>
                <div className="footer-wordmark">
                  <span className="brand-h">H.eight</span>
                </div>
                <p className="footer-tagline">Motorcycle Chain Care. Redefined.</p>
              </div>
            </div>  
            <p className="footer-about">
              Premium motorcycle chain care focused on cleaning and lubrication — nothing else.
            </p>
          </div>

          <div className="footer-col">
            <h4 className="footer-heading">Explore</h4>
            <div>
    
            <div className="footer-links">
            <ul className="footer-nav">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/products">Products</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><Link to="/how-it-works">How It Works</Link></li>
            </ul>
            </div>
            </div>
            </div>

          <div className="footer-col">
            <h4 className="footer-heading">Products</h4>
            <ul className="footer-links">
              <li>
                <Link to="/products" className="footer-product-link footer-product-cleaner">
                  <span className="footer-product-dot" aria-hidden="true" />
                  Advanced Motorcycle Chain Cleaner (200 ml)
                </Link>
              </li>
              <li>
                <Link to="/products" className="footer-product-link footer-product-lube">
                  <span className="footer-product-dot" aria-hidden="true" />
                  100% Synthetic Motorcycle Chain Lube (200 ml)
                </Link>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="footer-heading">Connect</h4>
            <ul className="footer-links">
              <li>
                <a href={`https://wa.me/919106233544?text=${encodeURIComponent('Hello, I would like to know more about H. eight products.')}`} target="_blank" rel="noreferrer">
                  WhatsApp Inquiry
                </a>
              </li>
              <li><a href="/contact#social-channels">Social Media</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">&copy; {new Date().getFullYear()} H. eight . All rights reserved.</p>
          <p className="footer-note">Dedicated to motorcycle chain cleaning &amp; lubrication.</p>
        </div>
      </div>
    </footer>
  )
}

export default  Footer;