import { useEffect, useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import '../styles/Home.css'
import '../styles/About.css'
import '../styles/Products.css'
import '../styles/HowItWorks.css'
import '../styles/Videos.css'
import '../styles/Contact.css'
import cleaner from '../assets/cleaner.png'
import lube from '../assets/lube.png'
import h8 from '../assets/h8.png'
import heroBgVideo from '../assets/BG.mp4'
import realClVideo from '../assets/real_cl.mp4'
import Reviews from './Reviews'

const PRODUCTS = [
  {
    id: 'cleaner',
    name: 'Advanced Motorcycle Chain Cleaner',
    volume: '200 ML',
    tag: '01 / CLEAN • 200 ML',
    image: cleaner,
    tagline: 'CLEAN BEYOND THE SURFACE.',
    description:
      'Removes grease, dirt, mud and old lubricant for a cleaner motorcycle chain.',
    features: [
      'Advanced grease removal',
      'Deep dirt and mud cleaning',
      'Quick-drying formula',
      'O-ring and X-ring compatible',
    ],
    accent: 'cleaner',
    color: '#FF5A1F',
  },
  {
    id: 'lube',
    name: '100% Synthetic Chain Lube',
    volume: '200 ML',
    tag: '02 / LUBRICATE • 200 ML',
    image: lube,
    tagline: 'ADVANCED LUBRICATION.',
    description:
      'Provides long-lasting chain lubrication with water and dust resistance.',
    features: [
      '100% synthetic base oil',
      'O-ring and X-ring compatible',
      'Water-resistant performance',
      'Anti-rust and corrosion protection',
    ],
    accent: 'lube',
    color: '#A3FF12',
  },
]

const VIDEO_STEPS = [
  'Dirty Chain',
  'Spray Cleaner',
  'Wipe Clean',
  'Let It Dry',
  'Apply Chain Lube',
  'Ready to Ride',
]

function useReveal() {
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal')

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 }
    )

    elements.forEach((element) => observer.observe(element))

    return () => observer.disconnect()
  }, [])
}

export default function Home() {
  useReveal()
  const videoRef = useRef(null)
  const userUnmutedRef = useRef(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return undefined

    video.muted = true

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (!userUnmutedRef.current) {
              video.muted = true
            }
            video.currentTime = 0
            const playPromise = video.play()
            if (playPromise && typeof playPromise.catch === 'function') {
              playPromise.catch(() => {})
            }
          } else {
            video.pause()
          }
        })
      },
      { threshold: 0.35 }
    )

    observer.observe(video)
    return () => observer.disconnect()
  }, [])

  const [activeIndex, setActiveIndex] = useState(0)
const [isFlipping, setIsFlipping] = useState(false)

const productStageRef = useRef(null)

const activeProduct = PRODUCTS[activeIndex]

const switchProduct = (index) => {
  if (isFlipping || index === activeIndex) return

  setIsFlipping(true)

  setTimeout(() => {
    setActiveIndex(index)
    setIsFlipping(false)
  }, 180)
}

const handleProductTilt = (e) => {
  if (e.pointerType !== 'mouse') return

  const stage = productStageRef.current
  if (!stage) return

  const rect = stage.getBoundingClientRect()

  const x = (e.clientX - rect.left) / rect.width
  const y = (e.clientY - rect.top) / rect.height

  const rotateY = (x - 0.5) * 18
  const rotateX = (0.5 - y) * 18

  stage.style.setProperty('--tilt-x', `${rotateX}deg`)
  stage.style.setProperty('--tilt-y', `${rotateY}deg`)
}

const resetProductTilt = () => {
  const stage = productStageRef.current

  if (!stage) return

  stage.style.setProperty('--tilt-x', '0deg')
  stage.style.setProperty('--tilt-y', '0deg')
}

  return (
    <>
      {/* HERO SECTION */}
      <section className="hero-section" id="home">
        <video
          className="hero-bg-video"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        >
          <source src={heroBgVideo} type="video/mp4" />
        </video>
        <div className="hero-bg-overlay" aria-hidden="true"></div>
        <div className="hero-glow" aria-hidden="true"></div>


        <div className="hero-grid">
          <div className="hero-copy reveal">
            <p className="hero-eyebrow">
              <span className="hero-eyebrow-line"></span>
              H. EIGHT / MOTORCYCLE CHAIN CARE
            </p>

            <h1 className="hero-title">
              <span className="hero-title-line">DIRT OFF.</span>
              <span className="hero-title-line">POWER ON.</span>
              <span className="hero-title-line hero-title-accent">RIDE UNSTOPPABLE.</span>
            </h1>

            <p className="hero-description">
              H. eight brings premium motorcycle chain care to every ride.
              Clean deeper, lube smarter and feel the difference in every twist
              of the throttle with just two purpose-built products.
            </p>

            <div className="hero-actions">
              <Link to="/products" className="hero-button hero-button-primary">
                Explore Products <span className="hero-arrow">↗</span>
              </Link>

              <Link to="/about" className="hero-button hero-button-secondary">
                See Our Story
              </Link>
            </div>

            <div className="hero-stats">
              <div className="hero-stat">
                <h3>02</h3>
                <p>Purpose-built products</p>
              </div>

              <div className="hero-stat-divider" aria-hidden="true"></div>

              <div className="hero-stat">
                <h3>
                  200<span className="hero-stat-unit">ML</span>
                </h3>
                <p>Precision pack size</p>
              </div>

              <div className="hero-stat-divider" aria-hidden="true"></div>

              <div className="hero-stat">
                <h3>
                  100<span className="hero-stat-unit">%</span>
                </h3>
                <p>Chain-care focus</p>
              </div>
            </div>
          </div>

          <div className="hero-showcase reveal">
            <div className="hero-product-stage">
              <div className="hero-stage-ring hero-stage-ring-outer" aria-hidden="true"></div>
              <div className="hero-stage-ring hero-stage-ring-inner" aria-hidden="true"></div>
              <div className="hero-stage-floor" aria-hidden="true"></div>

              <div className="hero-product hero-product-cleaner">
                <div className="hero-product-glow hero-glow-green" aria-hidden="true"></div>
                <img
                  src={cleaner}
                  alt="H. eight Advanced Motorcycle Chain Cleaner 200 ml"
                />
                <div className="hero-badge hero-step-badge hero-step-badge-left">
                  <span className="hero-step-label">STEP 01</span>
                  <span className="hero-step-title">CLEAN</span>
                </div>
              </div>

              <div className="hero-badge hero-ring-badge">
                <div className="hero-ring-badge-inner">
                  <span className="hero-ring-badge-small">THE COMPLETE</span>
                  <span className="hero-ring-badge-title">CHAIN</span>
                  <span className="hero-ring-badge-title">RITUAL</span>
                </div>
              </div>

              <div className="hero-product hero-product-lube">
                <div className="hero-product-glow hero-glow-secondary" aria-hidden="true"></div>
                <img
                  src={lube}
                  alt="H. eight 100% Synthetic Motorcycle Chain Lube 200 ml"
                />
                <div className="hero-badge hero-step-badge hero-step-badge-right">
                  <span className="hero-step-label">STEP 02</span>
                  <span className="hero-step-title">LUBRICATE</span>
                </div>
              </div>
            </div>
          </div>
        </div>

      </section>

      {/* ABOUT SECTION */}
      <section className="about-section" id="about">
        <div className="about-container">
          <div className="about-content reveal">
            <p className="about-label">ABOUT H. EIGHT</p>

            <h2 className="about-title">
              YOUR CHAIN DESERVES <span>BETTER.</span>
            </h2>

            <p className="about-description">
              H. eight was born for one mission: motorcycle chain care. We
              craft focused formulas that cut through grime and lock in smooth
              performance, so your ride never feels average.
            </p>

            <p className="about-text">
              No distractions. No unrelated products. Just a premium two-step
              ritual your chain will thank you for.
            </p>

            <div className="about-points">
              <div className="about-point about-point-leaf about-point-leaf-a">
                <div className="about-point-icon" aria-hidden="true">
                  <h3>◓</h3>
                </div>
                <div>
                  <h3>Motorcycle-Focused</h3>
                  <p>Built exclusively for chain cleaning and lubrication.</p>
                </div>
              </div>

              <div className="about-point about-point-leaf about-point-leaf-b">
                <div className="about-point-icon" aria-hidden="true">
               <h3>◒</h3>
                </div>
                <div>
                  <h3>Complete Two-Step Ritual</h3>
                  <p>
                    Clean with the Chain Cleaner, then protect with the
                    Synthetic Chain Lube.
                  </p>
                </div>
              </div>
            </div>

            <Link to="/about" className="home-link">
              Learn more about H. eight <span className="home-arrow">?</span>
            </Link>
          </div>

          <div className="about-image reveal">
            <div className="about-image-box">
              
                <div className="about-products">
                <img src={cleaner} alt="H. eight Chain Cleaner" />
                <img src={lube} alt="H. eight Chain Lube" />
              </div>

              <p className="about-image-text">PURPOSE-BUILT FOR MOTORCYCLES</p>
            </div>
          </div>
        </div>
      </section>

      
{/* PRODUCTS SECTION */}
<section
  className={`products-section home-products ${activeProduct.accent}`}
  id="products"
  style={{ '--product-accent': activeProduct.color }}
>
  <div className="products-container">

    {/* SECTION HEADING */}
    <div className="home-products-heading reveal">
      <div className="home-products-heading-left">
        <p className="products-label">
          <span className="products-line"></span>
          OUR PRODUCTS
        </p>

        <h2 className="products-title">
          ENGINEERED FOR <span>YOUR RIDE.</span>
        </h2>
      </div>

      <div className="home-products-heading-right">
        <p className="products-description">
          Two purpose-built essentials. One complete motorcycle
          chain-care ritual.
        </p>
      </div>
    </div>

    {/* PRODUCT SHOWCASE */}
    <article
      className={`home-product-showcase ${activeProduct.accent}`}
    >

      {/* LEFT SIDE - PRODUCT IMAGE */}
      <div className="home-product-visual">

        <div className="home-product-visual-inner">

          <div className="home-product-ring home-product-ring-outer" aria-hidden="true"></div>
          <div className="home-product-ring home-product-ring-inner" aria-hidden="true"></div>
          <div className="home-product-ring-glow" aria-hidden="true"></div>

          <div
            className={`home-product-image-stage ${
              isFlipping ? 'flipping' : ''
            }`}
            ref={productStageRef}
            onPointerMove={handleProductTilt}
            onPointerLeave={resetProductTilt}
            onClick={() => switchProduct(activeIndex === 0 ? 1 : 0)}
            role="button"
            tabIndex={0}
            aria-label={`Switch from ${activeProduct.name} to the other product`}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                switchProduct(activeIndex === 0 ? 1 : 0)
              }
            }}
          >
            <img
              src={activeProduct.image}
              alt={`H. eight ${activeProduct.name}`}
              className="home-product-bottle"
              draggable="false"
            />
          </div>

          <span className="home-product-volume">
            {activeProduct.volume}
          </span>

          <div className="home-product-helper">
            <span className="home-product-helper-dot"></span>
            TILT WITH CURSOR <span>•</span> TAP TO SWITCH
          </div>

        </div>
      </div>

      {/* RIGHT SIDE - COMPACT DETAILS CARD */}
      <div className="home-product-content">

        <div className="home-product-topline">
          <span className="home-product-step">
            {activeProduct.tag}
          </span>

          <span className="home-product-index">
            0{activeIndex + 1} / 02
          </span>
        </div>

        <p className="product-brand">
          H. EIGHT / MOTORCYCLE CARE
        </p>

        <h2 className="home-product-name">
          {activeProduct.name}
        </h2>

        <p className="home-product-tagline">
          {activeProduct.tagline}
        </p>

        <p className="home-product-description">
          {activeProduct.description}
        </p>

        <div className="home-product-feature-heading">
          PRODUCT HIGHLIGHTS
        </div>

        <ul className="home-product-features">
          {activeProduct.features.slice(0, 4).map((feature) => (
            <li key={feature}>
              <span className="home-product-check" aria-hidden="true">
                <svg
                  viewBox="0 0 16 16"
                  width="14"
                  height="14"
                  fill="none"
                >
                  <path
                    d="M3 8.2l3.1 3.1L13 4.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>

              <span>{feature}</span>
            </li>
          ))}
        </ul>

        {/* ACTION BUTTONS */}
        <div className="home-product-actions">

          <Link to="/products" className="home-product-button">
            VIEW PRODUCT DETAILS <span>↗</span>
          </Link>

          <a
            href={`https://wa.me/919106233544?text=${encodeURIComponent(
              `Hello, I am interested in H. eight ${activeProduct.name}.`
            )}`}
            target="_blank"
            rel="noreferrer"
            className="home-product-whatsapp"
          >
            ORDER ON WHATSAPP <span>↗</span>
          </a>

        </div>

        {/* PRODUCT TOGGLE */}
        <div className="home-product-switch">

          <button
            type="button"
            className={activeIndex === 0 ? 'active' : ''}
            onClick={() => switchProduct(0)}
            disabled={isFlipping || activeIndex === 0}
          >
            01 / CLEANER
          </button>

          <button
            type="button"
            className={activeIndex === 1 ? 'active' : ''}
            onClick={() => switchProduct(1)}
            disabled={isFlipping || activeIndex === 1}
          >
            02 / CHAIN LUBE
          </button>

        </div>

      </div>
    </article>
  </div>
</section>


  {/* WHY CHOOSE SECTION */}
      <section className="home-why-section" id="why">
        <div className="home-container">
          <div className="home-why-layout">
            <div className="home-why-left reveal">
              <p className="home-label">WHY CHOOSE H. EIGHT</p>

              <h2 className="home-section-title">
                MADE TO MAKE EVERY <span className="home-highlight">RIDE SMOOTHER.</span>
              </h2>

              <p className="home-section-text">
                H. eight doesn't do "good enough." Each formula is built to
                clean deeper, protect longer and keep your motorcycle chain
                performing at its peak.
              </p>

              <div className="home-why-brand">
                <img src={h8} alt="H. eight logo" />
                <div>
                  <h3>The H. eight standard</h3>
                  <p>
                    Focused products. Premium formulation. Real chain-care
                    results.
                  </p>
                </div>
              </div>
            </div>

            <div className="home-why-cards">
              <div className="home-why-card reveal">
                <p className="home-why-number">01</p>
                <h3>Deep Cleaning Performance</h3>
                <p>
                  Lifts grime, grease and old lube buildup for a clean chain
                  surface.
                </p>
              </div>

              <div className="home-why-card reveal">
                <p className="home-why-number">02</p>
                <h3>Smooth Lubrication</h3>
                <p>
                  100% synthetic lube for smooth, consistent chain movement.
                </p>
              </div>

              <div className="home-why-card reveal">
                <p className="home-why-number">03</p>
                <h3>Reduced Friction</h3>
                <p>
                  Helps your drivetrain feel sharper and more responsive.
                </p>
              </div>

              <div className="home-why-card reveal">
                <p className="home-why-number">04</p>
                <h3>Corrosion Protection</h3>
                <p>
                  Protects the chain against rust and everyday riding exposure.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS SECTION */}
      <section className="how-section" id="how-it-works">
        <div className="how-container">
          <div className="how-heading reveal">
            <p className="how-label">HOW IT WORKS</p>

            <h2 className="how-title">
              FOUR STEPS TO A <span>FLAWLESS SPIN.</span>
            </h2>

            <p className="how-description">
              A simple clean-and-lube ritual that keeps your chain smooth,
              sharp and ready for every ride.
            </p>
          </div>

          <div className="how-steps">
            <div className="how-step reveal">
              <span className="how-step-number">01</span>
              <h3>Inspect the Chain</h3>
              <p>Check for dirt, buildup and wear before you begin.</p>
            </div>

            <div className="how-step reveal">
              <span className="how-step-number">02</span>
              <h3>Apply Chain Cleaner</h3>
              <p>
                Spray H. eight Advanced Chain Cleaner evenly across the chain.
              </p>
            </div>

            <div className="how-step reveal">
              <span className="how-step-number">03</span>
              <h3>Clean &amp; Let Dry</h3>
              <p>Brush away grime and allow the chain to dry as instructed.</p>
            </div>

            <div className="how-step reveal">
              <span className="how-step-number">04</span>
              <h3>Apply Synthetic Lube</h3>
              <p>Apply H. eight 100% Synthetic Chain Lube as directed.</p>
            </div>
          </div>

          <div className="how-banner reveal">
            <div className="how-products">
              <img src={cleaner} alt="H. eight Chain Cleaner" />
              <span className="how-banner-plus">+</span>
              <img src={lube} alt="H. eight Chain Lube" />
            </div>

            <div className="how-banner-content">
              <h3>Clean. Dry. Lubricate.</h3>
              <p>
                The complete two-product system for motorcycle chain
                performance.
              </p>
            </div>

            <Link to="/how-it-works" className="home-button">
              See Full Process <span className="home-arrow">?</span>
            </Link>
          </div>
        </div>
      </section>

      {/* VIDEOS SECTION */}
      <section className="videos-section" id="videos">
        <div className="videos-container">
          <div className="videos-heading reveal">
            <p className="videos-label">VIDEO GALLERY</p>

            <h2 className="videos-title">
              WATCH GRIME LOSE. <span>PERFORMANCE WIN.</span>
            </h2>

            <p className="videos-description">
              From dirty links to a smooth, protected chain see the H. eight
              ritual in action.
            </p>
          </div>

          <div className="videos-list">
            <div className="videos-steps reveal">
              <p className="videos-steps-title">THE H. EIGHT STEPS</p>
              {VIDEO_STEPS.map((step, index) => (
                <div className="videos-flow-item" key={step}>
                  <div
                    className={`videos-step${
                      index === 0 || index === VIDEO_STEPS.length - 1
                        ? ' videos-step-end'
                        : ''
                    }`}
                  >
                    <span
                      className="videos-step-bullet"
                      style={{ '--step-index': index }}
                      aria-hidden="true"
                    />
                    <span>{step}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="videos-featured reveal">
              <video
                ref={videoRef}
                className="videos-featured-video"
                src={realClVideo}
                controls
                muted
                defaultMuted
                playsInline
                preload="metadata"
                onVolumeChange={(event) => {
                  if (!event.currentTarget.muted) {
                    userUnmutedRef.current = true
                  }
                }}
                aria-label="H. eight chain-care routine in action"
              />
            </div>
          </div>

          <div className="home-section-link reveal">
            <Link to="/how-it-works#how-it-works-videos" className="home-link">
              Watch demos <span className="home-arrow">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* REVIEWS SECTION */}
      <Reviews />

      {/* CONTACT SECTION */}
      <section className="contact-section" id="contact">
        <div className="contact-container">
          <div className="contact-content reveal">
            <div className="contact-left">
              <p className="contact-label">CONTACT</p>

              <h2 className="contact-title">
                GIVE YOUR CHAIN THE <span>H. EIGHT EDGE.</span>
              </h2>

              <p className="contact-description">
                Questions, product inquiries, or ready to upgrade your
                chain-care game? H. eight is just a message away.
              </p>
            </div>

            <div className="contact-right">
              <div className="contact-buttons">
                <a
                  href={`https://wa.me/919106233544?text=${encodeURIComponent('Hello, I would like to know more about H. Eight products.')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-button"
                >
                  WhatsApp Inquiry <span className="home-arrow">→</span>
                </a>

                <Link to="/contact" className="contact-button-outline">
                  Contact Us <span className="home-arrow">→</span>
                </Link>
              </div>

              <p className="contact-note">
                WhatsApp and social links available on the Contact
                page.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
