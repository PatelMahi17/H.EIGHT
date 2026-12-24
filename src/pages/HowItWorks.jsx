import { useEffect, useState } from 'react'
import '../styles/HowItWorks.css'
import '../styles/Videos.css'
import hero_bg from '../assets/howitwork_bg.png'
import CL from '../assets/CL.mp4'
import cleanerVideo from '../assets/cleaner.mp4'
import lubeVideo from '../assets/lube.mp4'

const STEPS = [
  {
    number: '01',
    title: 'Inspect the Chain',
    text: 'Check for dirt, buildup and dry patches before you start. A quick inspection helps you clean and lube more effectively.',
  },
  {
    number: '02',
    title: 'Apply Chain Cleaner',
    text: 'Spray H. eight Advanced Chain Cleaner evenly across the chain to break down grime, grease and old lube residue.',
  },
  {
    number: '03',
    title: 'Clean & Let Dry',
    text: 'Brush off loosened dirt and wipe the chain clean. Let it dry properly so the fresh lube can bond and perform.',
  },
  {
    number: '04',
    title: 'Apply Synthetic Lube',
    text: 'Apply H. eight 100% Synthetic Chain Lube along the chain as directed for smoother movement and lasting protection.',
  },
]

const WHY_NEEDED = [
  {
    title: 'Gets Rid of Dirt',
    withText: 'The cleaner washes off dirt, mud and old grease.',
    withoutText: 'Dirt stays on the chain and wears it down as you ride.',
  },
  {
    title: 'Less Rubbing',
    withText: 'The lube helps the chain move smoothly.',
    withoutText: 'A dry chain rubs metal on metal, gets hot and feels rough.',
  },
  {
    title: 'Chain Lasts Longer',
    withText: 'A clean, well-oiled chain lasts longer.',
    withoutText: 'It can wear out early, so you have to buy a new chain sooner.',
  },
  {
    title: 'Stops Rust',
    withText: 'The lube helps keep water off the chain.',
    withoutText: 'Rain can cause rust and stiff links that do not move well.',
  },
  {
    title: 'Quieter, Smoother Ride',
    withText: 'A clean chain runs quietly and gives smooth power.',
    withoutText: 'A dirty, dry chain makes noise and makes gear changes feel rough.',
  },
  {
    title: 'Easy to Do at Home',
    withText: 'Just two bottles. Clean first, then lube. It takes only a few minutes.',
    withoutText: 'If you skip it, small problems can turn into big repairs.',
  },
]

const VIDEOS = [
  {
    id: 1,
    title: 'Chain Cleaning',
    number: '01 / CLEANING',
    description: 'Watch the motorcycle chain cleaning process.',
    src: cleanerVideo,
  },
  {
    id: 2,
    title: 'Chain Lubrication',
    number: '02 / LUBRICATION',
    description: 'See how to apply motorcycle chain lubricant.',
    src: lubeVideo,
  },
  {
    id: 3,
    title: 'Complete Maintenance',
    number: '03 / FULL PROCESS',
    description: 'Explore the complete H. eight chain care process.',
    src: CL,
  },
]

function HowItWorks() {
  const [activeVideo, setActiveVideo] = useState(null)

  useEffect(() => {
    const page = document.querySelector('.how-page')
    const nodes = document.querySelectorAll('.how-reveal')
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
    <div className="how-page">
      <section className="how-hero">
        <img src={hero_bg} alt="" className="how-hero-bg" aria-hidden="true" />
        <div className="how-hero-overlay" aria-hidden="true" />

        <div className="how-hero-layout">
          <div className="how-hero-inner how-reveal">
            <p className="how-hero-eyebrow">
              <span className="how-hero-line" />
              H. EIGHT / HOW TO USE
            </p>

            <h1 className="how-hero-title">
              <span className="how-hero-title-line">CLEAN.</span>
              <span className="how-hero-title-line">LUBE.</span>
              <span className="how-hero-title-line how-hero-title-accent">RIDE BETTER.</span>
            </h1>

            <p className="how-hero-description">
              A simple two-product ritual built for smoother performance, cleaner chains,
              and a better ride every time.
            </p>

            <div className="how-hero-meta">
              <div className="how-hero-meta-item">
                <strong>04</strong>
                <span>Simple Steps</span>
              </div>
              <div className="how-hero-meta-divider" aria-hidden="true" />
              <div className="how-hero-meta-item">
                <strong>02</strong>
                <span>Purpose-built Products</span>
              </div>
              <div className="how-hero-meta-divider" aria-hidden="true" />
              <div className="how-hero-meta-item">
                <strong>01</strong>
                <span>Clean Chain Ritual</span>
              </div>
            </div>
          </div>

          <aside className="how-hero-panel how-reveal" aria-label="Chain care steps">
            <div className="how-hero-timeline">
              <div className="how-hero-timeline-item">
                <span className="how-hero-timeline-dot" />
                <span className="how-hero-timeline-word">Inspect</span>
              </div>
              <div className="how-hero-timeline-item">
                <span className="how-hero-timeline-dot" />
                <span className="how-hero-timeline-word">Clean</span>
              </div>
              <div className="how-hero-timeline-item">
                <span className="how-hero-timeline-dot" />
                <span className="how-hero-timeline-word">Dry</span>
              </div>
              <div className="how-hero-timeline-item">
                <span className="how-hero-timeline-dot" />
                <span className="how-hero-timeline-word">Lube</span>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="how-steps-section">
        <div className="how-page-container">
          <div className="how-section-heading how-reveal">
            <p className="how-kicker">
              <span className="how-kicker-line" />
              THE 4-STEP RITUAL
            </p>
            <h2 className="how-section-title">
              FOUR STEPS TO A <span>FLAWLESS SPIN.</span>
            </h2>
            <p className="how-section-lead">
              From inspection to lubrication, here's the complete H. eight chain-care process.
            </p>
          </div>

          <div className="how-steps-grid">
            {STEPS.map((step, index) => (
              <article
                className="how-step-card-pro how-reveal"
                key={step.number}
                style={{ transitionDelay: `${index * 70}ms` }}
              >
                <div className="how-step-card-top">
                  <span className="how-step-num">{step.number}</span>
                  <span className="how-step-tag">STEP</span>
                </div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
                <div className="how-step-card-footer" aria-hidden="true">
                  <span className="how-step-card-line" />
                  <span className="how-step-card-index">{step.number}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="how-videos-block" id="how-it-works-videos">
        <div className="how-page-container">
          <div className="how-section-heading how-section-heading-row how-reveal">
            <div>
              <p className="how-kicker">
                <span className="how-kicker-line" />
                WATCH THE PROCESS
              </p>
              <h2 className="how-section-title">
                SEE THE SHINE <span>IN MOTION.</span>
              </h2>
              <p className="how-section-lead how-section-lead-side">
                Watch the H. eight chain-care routine in action.
              </p>
            </div>
          </div>

          <div className="videos-grid">
            {VIDEOS.map((video, index) => (
              <div
                className="video-box how-reveal"
                key={video.id}
                style={{ transitionDelay: `${index * 70}ms` }}
              >
                <div
                  className="video-card-preview"
                  onClick={() => setActiveVideo(video)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') setActiveVideo(video)
                  }}
                >
                  <video muted preload="metadata">
                    <source src={video.src} type="video/mp4" />
                  </video>

                  <button className="video-play" type="button" aria-label={`Play ${video.title}`}>
                    ▶
                  </button>
                </div>

                <div className="video-box-info">
                  <p className="video-number">{video.number}</p>
                  <h3>{video.title}</h3>
                  <p>{video.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="how-why-section" id="why-use-these-products">
        <div className="how-page-container">
          <div className="how-section-heading how-reveal">
            <p className="how-kicker">
              <span className="how-kicker-line" />
              WHY YOU NEED THEM
            </p>
            <h2 className="how-section-title">
              WHY USE THESE <span>TWO PRODUCTS?</span>
            </h2>
            <p className="how-section-lead">
              Your chain gets dirty and dry every ride. Here's what these products do,
              and what can go wrong if you don't use them.
            </p>
          </div>

          <ul className="how-why-list">
            {WHY_NEEDED.map((item, index) => (
              <li
                className="how-why-item how-reveal"
                key={item.title}
                style={{ transitionDelay: `${index * 60}ms` }}
              >
                <div className="how-why-item-head">
                  <span className="how-why-bullet" aria-hidden="true" />
                  <h3>{item.title}</h3>
                </div>
                <div className="how-why-compare">
                  <p className="how-why-with">
                    <strong>If you use them:</strong> {item.withText}
                  </p>
                  <p className="how-why-without">
                    <strong>If you don't:</strong> {item.withoutText}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {activeVideo && (
        <div className="video-modal">
          <button
            className="video-close"
            onClick={() => setActiveVideo(null)}
            type="button"
            aria-label="Close video"
          >
            ✕
          </button>

          <video controls autoPlay playsInline>
            <source src={activeVideo.src} type="video/mp4" />
          </video>

          <h3>{activeVideo.title}</h3>
        </div>
      )}
    </div>
  )
}

export default HowItWorks
