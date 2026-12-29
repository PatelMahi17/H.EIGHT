import { useEffect } from 'react'
import { Routes, Route, useLocation, Navigate } from 'react-router-dom'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Products from './pages/Products.jsx'
import HowItWorks from './pages/HowItWorks.jsx'
import Reviews from './pages/Reviews.jsx'
import Contact from './pages/Contact.jsx'
import { PrivacyPolicyPage, TermsPage } from './pages/Legal.jsx'
import Embers from './components/Embers.jsx'
import './App.css';
import './styles/Home.css';
import './styles/About.css';
import './styles/Contact.css';
import './styles/HowItWorks.css';
import './styles/Products.css';
import './styles/Reviews.css';
import './styles/Videos.css';
import './styles/Header.css';
import './styles/Footer.css';
import './styles/Legal.css'

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '')
      const el = document.getElementById(id)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        return
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname, hash])
  return null
}

function App() {
  return (
    <div className="app">
      <Embers />
      <Header />
      <ScrollToTop />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/products" element={<Products />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/videos" element={<Navigate to="/how-it-works" replace />} />
          <Route path="/reviews" element={<Reviews />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/terms-of-care" element={<Navigate to="/terms" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App;