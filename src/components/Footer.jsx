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
            <h4 className="footer-heading">Contact us</h4>
            <ul className="footer-links footer-contact-links">
              <li>
                <a
                  href={`https://wa.me/919106233544?text=${encodeURIComponent('Hello, I would like to know more about H. Eight products.')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="footer-whatsapp-pill"
                >
                  <span className="footer-whatsapp-pill-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                      <path d="M20.52 3.48A11.94 11.94 0 0 0 12.02 0C5.43 0 .1 5.33.1 11.9c0 2.1.55 4.15 1.6 5.96L0 24l6.3-1.65a11.86 11.86 0 0 0 5.7 1.45h.01c6.58 0 11.92-5.34 11.92-11.9 0-3.18-1.24-6.17-3.41-8.42ZM12.01 21.8h-.01a9.86 9.86 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.64-.24-.37a9.86 9.86 0 0 1-1.52-5.28c0-5.46 4.45-9.9 9.92-9.9 2.65 0 5.14 1.03 7.01 2.9a9.84 9.84 0 0 1 2.9 7.01c0 5.46-4.45 9.89-9.93 9.89Zm5.44-7.41c-.3-.15-1.77-.87-2.05-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49 0 1.47 1.07 2.89 1.22 3.09.15.2 2.1 3.2 5.08 4.49.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
                    </svg>
                  </span>
                  <span>WhatsApp Inquiry</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-follow">
          <h4 className="footer-follow-title">FOLLOW US</h4>
          <div className="footer-follow-cards">
            <a
              href="https://www.instagram.com/h.eight.india?fqnt=OXBoNWQ0eHgycmZr"
              target="_blank"
              rel="noreferrer"
              className="footer-follow-card footer-follow-card-instagram"
              aria-label="Follow H. eight on Instagram"
            >
              <span className="footer-follow-card-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
                  <rect x="3" y="3" width="18" height="18" rx="5" stroke="#fff" strokeWidth="1.8" />
                  <circle cx="12" cy="12" r="4.1" stroke="#fff" strokeWidth="1.8" />
                  <circle cx="17.35" cy="6.65" r="1.15" fill="#fff" />
                </svg>
              </span>
              <span className="footer-follow-card-body">
                <span className="footer-follow-card-eyebrow">FOLLOW US ON</span>
                <span className="footer-follow-card-name">INSTAGRAM</span>
                <span className="footer-follow-card-handle">@h.eight.india</span>
              </span>
              <span className="footer-follow-card-arrow" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 17 17 7" />
                  <path d="M7 7h10v10" />
                </svg>
              </span>
            </a>

            <a
              href="https://www.youtube.com/@h8hubbautocarebrand"
              target="_blank"
              rel="noreferrer"
              className="footer-follow-card footer-follow-card-youtube"
              aria-label="Follow H. eight on YouTube"
            >
              <span className="footer-follow-card-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="#FFFFFF">
                  <path d="M23 12s0-3.2-.4-4.7a2.5 2.5 0 0 0-1.8-1.8C19.3 5 12 5 12 5s-7.3 0-8.8.5A2.5 2.5 0 0 0 1.4 7.3C1 8.8 1 12 1 12s0 3.2.4 4.7a2.5 2.5 0 0 0 1.8 1.8c1.5.5 8.8.5 8.8.5s7.3 0 8.8-.5a2.5 2.5 0 0 0 1.8-1.8c.4-1.5.4-4.7.4-4.7Z" />
                  <path d="M9.75 15.02 15.5 12l-5.75-3.02v6.04Z" fill="#FF0000" />
                </svg>
              </span>
              <span className="footer-follow-card-body">
                <span className="footer-follow-card-eyebrow">FOLLOW US ON</span>
                <span className="footer-follow-card-name">YOUTUBE</span>
                <span className="footer-follow-card-handle">@h8hubbeautycarebrand</span>
              </span>
              <span className="footer-follow-card-arrow" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 17 17 7" />
                  <path d="M7 7h10v10" />
                </svg>
              </span>
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">&copy; {new Date().getFullYear()} H. eight Premium Auto Care. All rights reserved.</p>
          <p className="footer-credit">
            Developed with <span className="footer-credit-heart" aria-label="love">♡</span> by{' '}
            <a
              href="https://www.techstrota.com/"
              target="_blank"
              rel="noreferrer"
              className="footer-credit-link"
            >
              Techstrota
            </a>
          </p>
          <div className="footer-legal-links">
            <Link to="/privacy-policy" className="footer-credit-link">Privacy Policy</Link>
            <Link to="/terms" className="footer-credit-link">Terms of Care</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default  Footer;