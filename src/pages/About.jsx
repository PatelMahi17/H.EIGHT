import { useEffect } from 'react'
import '../styles/About.css'

const PILLARS = [
  {
    number: '01',
    icon: '◎',
    title: 'TESTED SEAL COMPATIBILITY',
    text: 'Tested for compatibility with O-ring and X-ring chain seals.',
  },
  {
    number: '02',
    icon: '✳',
    title: 'FAST CLEANING ACTION',
    text: 'Designed to remove road dirt, mud and accumulated grease.',
  },
  {
    number: '03',
    icon: '◷',
    title: 'QUICK-DRYING & NO RESIDUE',
    text: 'A quick-drying formula designed to leave the chain ready for lubrication.',
  },
  {
    number: '04',
    icon: '◈',
    title: '100% SYNTHETIC BASE',
    text: 'Fully synthetic base oil for dependable motorcycle chain lubrication.',
  },
  {
    number: '05',
    icon: '⟡',
    title: 'TESTED LOW FLING-OFF',
    text: 'Tested low fling-off performance helps keep lubricant on the chain.',
  },
  {
    number: '06',
    icon: '⌁',
    title: 'WATER & RUST DEFENSE',
    text: 'Water resistance and anti-corrosion protection support chain care.',
  },
  {
    number: '07',
    icon: '盾',
    title: 'SAFETY FIRST PROTOCOL',
    text: 'Clear safety instructions. Always service chains with the engine switched OFF.',
  },
  {
    number: '08',
    icon: '▣',
    title: 'CONVENIENT 200 ML AEROSOL',
    text: 'Easy-to-use aerosol cans designed for practical chain maintenance.',
  },
]

function About() {
  useEffect(() => {
    const page = document.querySelector('.about-page')
    const nodes = document.querySelectorAll('.about-reveal')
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
    
    <section className="about-page">
      {/* HERO */}
      <div className="about-page-hero">

        <div className="about-page-container about-hero-inner">
          <div className="about-hero-copy about-reveal">
            <span className="about-page-badge">
              <span className="about-badge-line" aria-hidden="true" />
              BRAND STORY & VISION
            </span>

            <h1 className="about-page-title">
              <span className="about-title-line">PASSION FOR</span>
              <span className="about-title-line about-title-accent">PERFORMANCE.</span>
            </h1>

            <p className="about-page-subtitle">
              Built around a passion for motorcycles and a commitment to
              dependable chain care. H. eight brings together focused products,
              practical innovation and performance-driven maintenance.
            </p>
          </div>
        </div>

        <div className="about-hero-scroll" aria-hidden="true">
          <span className="about-hero-scroll-line" />
          <span className="about-hero-scroll-text">SCROLL</span>
        </div>
      </div>

      {/* FOUNDATION */}
      <div className="about-foundation">
        <div className="about-page-container about-foundation-layout">
          <div className="about-foundation-left about-reveal">
            <p className="about-page-eyebrow">
              <span className="about-eyebrow-line" aria-hidden="true" />
              OUR FOUNDATION
            </p>

            <h2 className="about-foundation-heading">
              VISION, STORY
              <br />
              &amp; STANDARD
              <br />
              <span>OF CARE.</span>
            </h2>

            <p className="about-foundation-lead">
              We noticed that many auto care products focused only on
              superficial appearances, while riders wanted something that
              delivered real performance, long-lasting protection, and
              genuine trust.
            </p>

            <div className="about-foundation-signature" aria-hidden="true">
              <span className="about-foundation-signature-mark">H.8</span>
              <span className="about-foundation-signature-line" />
            </div>
          </div>

          <div className="about-foundation-right">
            {/* CARD 01 */}
            <article className="about-info-card about-reveal">
              <div className="about-info-card-top">
                <span className="about-card-index">01</span>
                <span className="about-card-number">01 / VISION</span>
              </div>

              <h3>H. EIGHT VISION</h3>

              <p className="about-vision-quote">
                "Every great journey begins with a single step, and this is
                ours. H. eight was founded with a simple yet powerful
                vision—to provide every bike enthusiast with premium auto
                care products that deliver exceptional quality, protection,
                and performance. We believe every rider deserves products
                they can trust, products that keep their machines looking
                their best and performing at their peak."
              </p>

              <p>
                Our dream is to reach every bike lover across India and become
                a part of their riding journey. We are committed to continuous
                innovation, uncompromising quality, and building lasting trust
                with our customers. This is just the beginning, and our vision
                is to grow H. eight into one of India&apos;s largest, most trusted,
                and most loved premium auto care brands.
              </p>
            </article>

            {/* CARD 02 */}
            <article className="about-info-card about-reveal">
              <div className="about-info-card-top">
                <span className="about-card-index">02</span>
                <span className="about-card-number">02 / OUR STORY</span>
              </div>

              <h3>EVERY GREAT BRAND BEGINS WITH A DREAM</h3>

              <p>
                H. eight was born from a passion for motorcycles and a belief
                that every rider deserves products they can truly trust. We
                noticed that many auto care products in the market focused
                only on appearance, while riders wanted something that
                delivered real performance, long-lasting protection, and
                premium quality.
              </p>

              <p>
                That vision inspired us to create H. eight—a brand built on
                quality, trust, and innovation. Every product we offer is
                carefully selected to help riders protect, maintain, and
                enhance their vehicles.
              </p>
            </article>

            {/* CARD 03 */}
            <article className="about-info-card about-info-card-overview about-reveal">
              <div className="about-info-card-top">
                <span className="about-card-index">03</span>
                <span className="about-card-number">03 / OVERVIEW</span>
              </div>

              <h3>COMPANY & BRAND PRINCIPLES</h3>

              <div className="about-overview-table">
                <div className="about-overview-row">
                  <span>BRAND NAME</span>
                  <strong>H. eight / H.8</strong>
                </div>

                <div className="about-overview-row">
                  <span>INDUSTRY</span>
                  <strong>Automotive Care Products</strong>
                </div>

                <div className="about-overview-row">
                  <span>PRIMARY MARKET</span>
                  <strong>Pan-India Operations</strong>
                </div>

                <div className="about-overview-row">
                  <span>BRAND STYLE</span>
                  <strong>Luxury Minimalism + Performance</strong>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>

      {/* CORE PILLARS */}
      <div className="about-pillars">
        <div className="about-pillars-ambient" aria-hidden="true" />
        <div className="about-page-container">
          <div className="about-pillars-heading about-reveal">
            <p className="about-page-eyebrow about-page-eyebrow-center">
              <span className="about-eyebrow-line" aria-hidden="true" />
              CORE PILLARS
              <span className="about-eyebrow-line" aria-hidden="true" />
            </p>

            <h2>
              THE EIGHT STANDARDS OF
              <span> H. EIGHT.</span>
            </h2>

            <p>
              Eight principles that guide our approach to motorcycle
              chain cleaning, lubrication and everyday maintenance.
            </p>
          </div>

          <div className="about-pillars-grid">
            {PILLARS.map((pillar, index) => (
              <article
                className="about-pillar-card about-reveal"
                key={pillar.number}
                style={{ transitionDelay: `${index * 60}ms` }}
              >
                <div className="about-pillar-top">
                  <span className="about-pillar-icon">
                    <span className="about-pillar-icon-inner">{pillar.icon}</span>
                  </span>

                  <span className="about-pillar-number">{pillar.number} / 08</span>
                </div>

                <h3>{pillar.title}</h3>

                <p>{pillar.text}</p>

                <div className="about-pillar-footer">
                  <span className="about-pillar-line" aria-hidden="true" />
                  <span className="about-pillar-index" aria-hidden="true">
                    {pillar.number}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About ;

