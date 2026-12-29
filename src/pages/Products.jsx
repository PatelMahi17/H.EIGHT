import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import '../styles/Products.css'
import hero_bg from '../assets/product_bg.png'
import cleaner from '../assets/cleaner.png'
import lube from '../assets/lube.png'
import combo from '../assets/product.png'

const PRODUCTS = [
  {
    id: 'cleaner',
    step: '01 / CLEAN',
    volume: '200 ML',
    brand: 'H. EIGHT / MOTORCYCLE CARE',
    name: 'Advanced Motorcycle Chain Cleaner',
    tagline: 'CLEAN BEYOND THE SURFACE.',
    description:
      'An aerosol cleaning solution developed to help remove stubborn grease, accumulated dirt, mud and old chain lubricant from motorcycle chains. Fast cleaning action with quick-drying, no-residue performance and tested O-ring & X-ring compatibility.',
    features: [
      'Advanced Grease Removal (Tested)',
      'Deep Dirt & Mud Cleaning',
      'Old Lubricant Removal',
      'Fast Cleaning Action',
      'Quick-Drying Formula',
      'O-Ring & X-Ring Compatible (Tested)',
      'No-Residue Performance (Tested)',
    ],
    image: cleaner,
    accent: 'cleaner',
  },
  {
    id: 'lube',
    step: '02 / LUBRICATE',
    volume: '200 ML',
    brand: 'H. EIGHT / MOTORCYCLE CARE',
    name: '100% Synthetic Chain Lube',
    tagline: 'ADVANCED LUBRICATION.',
    description:
      'Formulated with fully synthetic base oil, this advanced 200 ml aerosol lubricant provides long-lasting lubrication with tested O-ring and X-ring compatibility, water resistance, low fling-off and dust resistance.',
    features: [
      'Fully synthetic base oil formulation',
      'O-ring and X-ring compatible — tested',
      'Water-resistant performance — tested',
      'Long-lasting lubrication — tested',
      'Anti-rust and corrosion protection — tested',
      'Low fling-off — tested',
      'Dust-resistant performance — tested',
    ],
    image: lube,
    accent: 'lube',
  },
  {
    id: 'combo',
    step: '03 / COMPLETE CARE',
    volume: '2 x 200 ML',
    brand: 'H. EIGHT / MOTORCYCLE CARE',
    name: 'Chain Care Combo Pack',
    tagline: 'CLEAN. LUBE. RIDE.',
    description:
      'The complete H. eight chain-care duo. Pair the Advanced Chain Cleaner with 100% Synthetic Chain Lube for a full clean-and-protect ritual that keeps your motorcycle chain smooth, quiet and ready for every ride.',
    features: [
      'Complete clean + lubricate routine',
      'Includes Chain Cleaner (200 ML)',
      'Includes 100% Synthetic Chain Lube (200 ML)',
      'Pocket-ready duo for rides',
      'Built for everyday motorcycle care',
      'Consistent H. eight performance',
    ],
    image: combo,
    accent: 'combo',
  },
]

function Products() {
  useEffect(() => {
    const page = document.querySelector('.products-page')
    const nodes = document.querySelectorAll('.products-reveal')
    if (page) page.classList.add('is-ready')
    if (!nodes.length) return undefined

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) {
      nodes.forEach((node) => node.classList.add('is-visible'))
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    )

    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [])

  return (
    <section className="products-section products-page">
      <div className="products-page-hero">
        <img src={hero_bg} alt="" className="products-page-hero-bg" aria-hidden="true" />
        <div className="products-page-hero-overlay" aria-hidden="true" />

        <div className="products-page-hero-layout">
          <div className="products-page-hero-inner products-reveal">
            <p className="products-label">
              <span className="products-line" aria-hidden="true" />
              H. EIGHT / OUR PRODUCTS
            </p>

            <h1 className="products-title">
              <span className="products-page-hero-title-line">BUILT TO</span>
              <span className="products-page-hero-title-line">CLEAN.</span>
              <span className="products-page-hero-title-line products-page-hero-title-accent">
                MADE TO LAST.
              </span>
            </h1>

            <p className="products-description">
              Purpose-built motorcycle chain care. Two compact essentials for a cleaner,
              smoother ride.
            </p>

            <div className="products-page-hero-meta">
              <div className="products-page-hero-meta-item">
                <strong>03</strong>
                <span>Purpose-built Products</span>
              </div>
              <div className="products-page-hero-meta-divider" aria-hidden="true" />
              <div className="products-page-hero-meta-item">
                <strong>200 ML</strong>
                <span>Each Can</span>
              </div>
              <div className="products-page-hero-meta-divider" aria-hidden="true" />
              <div className="products-page-hero-meta-item">
                <strong>01</strong>
                <span>Complete Chain Care</span>
              </div>
            </div>
          </div>

        </div>
      </div>

      <div className="products-page-content">
        <div className="products-container">
          <div className="products-page-list">
          {PRODUCTS.map((product, index) => (
            <article
              className={`product-page-card ${product.accent} products-reveal${index === 1 ? ' reverse' : ''}`}
              key={product.id}
              style={{ transitionDelay: `${index * 90}ms` }}
            >
              <div className="product-visual">
                <div className="product-card-glow" aria-hidden="true" />
                <div className="product-visual-top">
                  <span className="product-tag">{product.step}</span>
                  <span className="product-volume">{product.volume}</span>
                </div>
                <img src={product.image} alt={product.name} className="product-image" />
              </div>

              <div className="product-content">
                <p className="product-brand">{product.brand}</p>
                <h2 className="product-name">{product.name}</h2>
                <p className="product-tagline">{product.tagline}</p>
                <p className="product-description">{product.description}</p>

                <div className="product-feature-heading">PRODUCT HIGHLIGHTS</div>
                <ul className="product-features">
                  {product.features.map((feature) => (
                    <li key={feature}>
                      <span className="product-feature-dot" aria-hidden="true" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="product-actions">
                  <Link to="/contact" className="product-button">
                    Enquire Now
                  </Link>
                  <span className="product-note">Motorcycle Chain Care</span>
                </div>
              </div>
            </article>
          ))}
        </div>
        </div>
      </div>
    </section>
  )
}

export default Products

