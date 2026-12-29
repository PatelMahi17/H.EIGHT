import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import h8 from '../assets/h8.png'
import '../styles/Header.css'

function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll() 
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="header-container">

        {/* LOGO */}
        <Link className="logo" to="/">
          <img src={h8} alt="H. eight logo" className="logo-img" />
          <span className="logo-text"> </span>  </Link>

        <button
          className={`menu-toggle${menuOpen ? ' open' : ''}`}
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>

        <ul
          className={`nav-links${menuOpen ? ' open' : ''}`}
          onClick={() => setMenuOpen(false)}
        >
          <li><NavLink to="/" end>Home</NavLink></li>
          <li><NavLink to="/products">Products</NavLink></li>
          <li><NavLink to="/how-it-works">How It Works</NavLink></li>
          <li><NavLink to="/about">About</NavLink></li>
          <li><NavLink to="/contact">Contact</NavLink></li>
        </ul>

        <a
          className="whatsapp"
          href={`https://wa.me/919106233544?text=${encodeURIComponent('Hello, I would like to know more about H. Eight products.')}`}
          target="_blank"
          rel="noreferrer"
        >
          <span className="header-whatsapp-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
              <path d="M20.52 3.48A11.94 11.94 0 0 0 12.02 0C5.43 0 .1 5.33.1 11.9c0 2.1.55 4.15 1.6 5.96L0 24l6.3-1.65a11.86 11.86 0 0 0 5.7 1.45h.01c6.58 0 11.92-5.34 11.92-11.9 0-3.18-1.24-6.17-3.41-8.42ZM12.01 21.8h-.01a9.86 9.86 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.64-.24-.37a9.86 9.86 0 0 1-1.52-5.28c0-5.46 4.45-9.9 9.92-9.9 2.65 0 5.14 1.03 7.01 2.9a9.84 9.84 0 0 1 2.9 7.01c0 5.46-4.45 9.89-9.93 9.89Zm5.44-7.41c-.3-.15-1.77-.87-2.05-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49 0 1.47 1.07 2.89 1.22 3.09.15.2 2.1 3.2 5.08 4.49.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
            </svg>
          </span>
          <span>WhatsApp Inquiry</span>
        </a>
      </div>
    </nav>
  )
}

export default Header;
