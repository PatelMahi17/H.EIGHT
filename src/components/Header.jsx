import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import h8 from '../assets/h8.png'
import '../styles/Header.css'

function Header() {
  const [scrolled, setScrolled] = useState(false)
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

        <ul className="nav-links">
          <li><NavLink to="/" end>Home</NavLink></li>
          <li><NavLink to="/products">Products</NavLink></li>
          <li><NavLink to="/how-it-works">How It Works</NavLink></li>
          <li><NavLink to="/about">About</NavLink></li>
          <li><NavLink to="/reviews">Reviews</NavLink></li>
          <li><NavLink to="/contact">Contact</NavLink></li>
        </ul>

        <Link className="whatsapp" to="/contact"> WhatsApp Inquiry</Link>
      </div>
    </nav>
  )
}

export default Header;
