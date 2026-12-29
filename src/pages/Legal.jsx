import { Link } from 'react-router-dom'
import '../styles/Legal.css'

const WHATSAPP_NUMBER = '919106233544'
const WHATSAPP_DISPLAY = '+91 91062 33544'

function ShieldIcon({ size = 22 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  )
}

function FileIcon({ size = 22 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
      <path d="M14 2v4a2 2 0 0 0 2 2h4" />
      <path d="M10 9H8" />
      <path d="M16 13H8" />
      <path d="M16 17H8" />
    </svg>
  )
}

function PowerIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 2v10" />
      <path d="M18.36 6.64a9 9 0 1 1-12.73 0" />
    </svg>
  )
}

function DiscIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="3" />
      <path d="M12 3v3" />
      <path d="M12 18v3" />
      <path d="M3 12h3" />
      <path d="M18 12h3" />
    </svg>
  )
}

function FlameIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
    </svg>
  )
}

function LegalLayout({ badge, crumb, title, description, metaIcon, metaText, sections, children }) {
  const scrollToSection = (id) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <div className="legal-page">
      {/* Hero */}
      <section className="legal-hero">
        <div className="legal-container">
          <div className="legal-hero-inner">
            <p className="legal-breadcrumb">
              <Link to="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span>{crumb}</span>
            </p>
            <div className="legal-badge-row">
              <span className="legal-badge-dot" aria-hidden="true" />
              <span>{badge}</span>
            </div>
            <h1 className="legal-title">{title}</h1>
            <p className="legal-description">{description}</p>
          </div>
        </div>
      </section>

      {/* Body: sticky sidebar nav + content */}
      <div className="legal-container legal-layout">
        <aside className="legal-sidebar">
          <nav className="legal-toc" aria-label="Page sections">
            <p className="legal-toc-label">On this page</p>
            <ul>
              {sections.map((item, index) => (
                <li key={item.id}>
                  <button
                    type="button"
                    className="legal-toc-link"
                    onClick={() => scrollToSection(item.id)}
                  >
                    <span className="legal-toc-number">0{index + 1}</span>
                    <span>{item.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div className="legal-help-card">
            <p className="legal-help-title">Need assistance?</p>
            <p className="legal-help-text">Reach our team directly on WhatsApp for orders or queries.</p>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hello, I would like to know more about H. Eight products.')}`}
              target="_blank"
              rel="noreferrer"
              className="legal-help-btn"
            >
              WhatsApp Us
            </a>
          </div>
        </aside>

        <div className="legal-content">
          <div className="legal-meta-bar">
            <span className="legal-meta-icon">{metaIcon}</span>
            <span className="legal-meta-text">{metaText}</span>
          </div>
          {children}
        </div>
      </div>
    </div>
  )
}

export function PrivacyPolicyPage() {
  return (
    <LegalLayout
      badge="Data Protection"
      crumb="Privacy Policy"
      title="PRIVACY POLICY"
      description="Our straightforward commitment to safeguarding customer information and direct communication records."
      metaIcon={<ShieldIcon />}
      metaText="Last Updated: October 2026 · H. eight Premium Auto Care"
      sections={[
        { id: 'privacy-collect', label: 'Information We Collect' },
        { id: 'privacy-handled', label: 'How Information Is Handled' },
        { id: 'privacy-contact', label: 'Contact & Opt-Out' },
      ]}
    >
      <section id="privacy-collect" className="legal-section">
        <h2 className="legal-section-title">Information We Collect</h2>
        <p>
          We do not collect unnecessary tracking cookies or store payment credentials. We only process information you voluntarily share with our WhatsApp concierge ({WHATSAPP_DISPLAY}) to complete an order:
        </p>
        <div className="legal-points-grid">
          <div className="legal-point-card">
            <span className="legal-point-num">01</span>
            <p>Customer name and contact telephone number.</p>
          </div>
          <div className="legal-point-card">
            <span className="legal-point-num">02</span>
            <p>Shipping address and pincode for ground transport logistics.</p>
          </div>
          <div className="legal-point-card">
            <span className="legal-point-num">03</span>
            <p>Inquiry details regarding motorcycle model and chain type.</p>
          </div>
        </div>
      </section>

      <section id="privacy-handled" className="legal-section">
        <h2 className="legal-section-title">How Information Is Handled</h2>
        <p>
          Your information is used strictly to package and dispatch authentic H. eight products, verify pincode coverage, and provide tracking numbers. We never sell or distribute your details to telemarketers.
        </p>
      </section>

      <section id="privacy-contact" className="legal-section legal-section-accent">
        <div className="legal-optout-text">
          <h2 className="legal-section-title">Contact &amp; Opt-Out</h2>
          <p>
            You can request removal of your past order details at any time by messaging our verified WhatsApp business desk directly.
          </p>
        </div>
        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hello, I would like to request removal of my order details.')}`}
          target="_blank"
          rel="noreferrer"
          className="legal-whatsapp-btn"
        >
          <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
            <path d="M20.52 3.48A11.94 11.94 0 0 0 12.02 0C5.43 0 .1 5.33.1 11.9c0 2.1.55 4.15 1.6 5.96L0 24l6.3-1.65a11.86 11.86 0 0 0 5.7 1.45h.01c6.58 0 11.92-5.34 11.92-11.9 0-3.18-1.24-6.17-3.41-8.42ZM12.01 21.8h-.01a9.86 9.86 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.64-.24-.37a9.86 9.86 0 0 1-1.52-5.28c0-5.46 4.45-9.9 9.92-9.9 2.65 0 5.14 1.03 7.01 2.9a9.84 9.84 0 0 1 2.9 7.01c0 5.46-4.45 9.89-9.93 9.89Zm5.44-7.41c-.3-.15-1.77-.87-2.05-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49 0 1.47 1.07 2.89 1.22 3.09.15.2 2.1 3.2 5.08 4.49.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
          </svg>
          <span>Request Removal on WhatsApp</span>
        </a>
      </section>
    </LegalLayout>
  )
}

export function TermsPage() {
  return (
    <LegalLayout
      badge="Chemical Safety"
      crumb="Terms of Care"
      title="TERMS OF CARE & SAFETY"
      description="Important guidelines regarding the operational use and safe handling of aerosol automotive care formulations."
      metaIcon={<FileIcon />}
      metaText="Standard Application Terms · H. eight India"
      sections={[
        { id: 'terms-safety', label: 'Mechanical Safety' },
        { id: 'terms-orders', label: 'Orders & Inquiries' },
      ]}
    >
      <section id="terms-safety" className="legal-section">
        <h2 className="legal-section-title">Mechanical Safety Protocols</h2>
        <p>
          H. eight Advanced Motorcycle Chain Cleaner and 100% Synthetic Chain Lube are pressurized chemical aerosol products. Users must follow mandatory safety protocols:
        </p>
        <div className="legal-safety-grid">
          <div className="legal-safety-card">
            <span className="legal-safety-icon"><PowerIcon /></span>
            <h3>Engine OFF</h3>
            <p>Always ensure the motorcycle engine is switched completely off and the motorcycle is in neutral. Never clean or lubricate a moving chain with the engine running.</p>
          </div>
          <div className="legal-safety-card">
            <span className="legal-safety-icon"><DiscIcon /></span>
            <h3>Brake System Isolation</h3>
            <p>Chemical overspray on brake discs, brake pads, or calipers will severely reduce braking performance. Always shield braking surfaces during spray.</p>
          </div>
          <div className="legal-safety-card">
            <span className="legal-safety-icon"><FlameIcon /></span>
            <h3>Storage &amp; Flammability</h3>
            <p>Canisters contain flammable propellants. Store below 50°C and keep away from hot exhausts, sparks, and open flames.</p>
          </div>
        </div>
      </section>

      <section id="terms-orders" className="legal-section">
        <h2 className="legal-section-title">Orders &amp; Order Inquiries</h2>
        <p>
          All purchase requests initiated via WhatsApp ({WHATSAPP_DISPLAY}) are subject to pincode confirmation and ground transport availability across India.
        </p>
      </section>
    </LegalLayout>
  )
}
