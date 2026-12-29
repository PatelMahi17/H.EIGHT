import productImg from '../assets/product.png'
import '../styles/WhyChoose.css'

function SprayIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9 10h6v10a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1V10z" />
      <path d="M10 10V7h4v3" />
      <path d="M12 7V5" />
      <path d="M17.5 5.5 19 4" />
      <path d="M18 8h2" />
      <path d="M17.5 10.5 19 12" />
      <path d="M6.5 5.5 5 4" />
      <path d="M6 8H4" />
    </svg>
  )
}

function DropIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
      <path d="M9 15a3 3 0 0 0 3 3" />
    </svg>
  )
}

function BoltIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />
    </svg>
  )
}

function ShieldIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  )
}

function WaveIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M11 5 6 9H2v6h4l5 4V5z" />
      <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
      <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
    </svg>
  )
}

function PackIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
      <path d="m3.3 7 8.7 5 8.7-5" />
      <path d="M12 22V12" />
    </svg>
  )
}

const BENEFITS = [
  {
    number: '01',
    title: 'Deep Cleaning Performance',
    tone: 'cleaner',
    ring: 'inner',
    angle: -120,
    icon: <SprayIcon />,
  },
  {
    number: '02',
    title: 'Smooth Lubrication',
    tone: 'lube',
    ring: 'outer',
    angle: -60,
    icon: <DropIcon />,
  },
  {
    number: '03',
    title: 'Reduced Friction',
    tone: 'neutral',
    ring: 'inner',
    angle: 0,
    icon: <BoltIcon />,
  },
  {
    number: '04',
    title: 'Corrosion Protection',
    tone: 'neutral',
    ring: 'outer',
    angle: 60,
    icon: <ShieldIcon />,
  },
  {
    number: '05',
    title: 'Quiet Drivetrain',
    tone: 'neutral',
    ring: 'inner',
    angle: 120,
    icon: <WaveIcon />,
  },
  {
    number: '06',
    title: 'Pocket-Ready 200 ml Duo',
    tone: 'neutral',
    ring: 'outer',
    angle: 180,
    icon: <PackIcon />,
  },
]

export default function WhyChoose() {
  return (
    <section className="why-choose-section" id="why">
      <div className="why-choose-inner">
        <header className="why-choose-header reveal">
          <h2 className="why-choose-title">
            WHY CHOOSE <span>H.EIGHT</span>
          </h2>
          <p className="why-choose-description">
            From daily commutes to long highway runs, our 2-step chain care system removes
            grit, cuts friction and extends chain life.
          </p>
          <p className="why-choose-subtitle">
            2-STEP SYSTEM
            <span className="why-choose-subtitle-dot" aria-hidden="true" />
            CLEAN &amp; LUBE
          </p>
        </header>

        <div className="why-solar-stage reveal">
          {/* Two horizontal elliptical rings: inner & outer */}
          <div className="why-solar-system" aria-hidden="true">
            <span className="why-solar-ring why-solar-ring-inner" />
            <span className="why-solar-ring why-solar-ring-outer" />
            <span className="why-solar-glow" />
          </div>

          {/* Sun: product in center */}
          <div className="why-solar-sun">
            <img
              src={productImg}
              alt="H. eight Chain Cleaner and Chain Lube combo pack"
              className="why-choose-product"
              loading="lazy"
            />
          </div>

          {/* Odd cards (01, 03, 05) on inner ring, even cards (02, 04, 06) on outer ring */}
          <div className="why-solar-orbits">
            {BENEFITS.map((item) => (
              <article
                key={item.number}
                className={`why-orbit-card why-orbit-card-${item.ring} why-orbit-card-${item.tone}`}
                style={{ '--angle': `${item.angle}deg` }}
              >
                <span className="why-orbit-card-icon" aria-hidden="true">
                  {item.icon}
                </span>
                <div className="why-orbit-card-body">
                  <span className="why-orbit-card-num">{item.number}</span>
                  <h3 className="why-orbit-card-title">{item.title}</h3>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
