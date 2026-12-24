import { useCallback, useEffect, useRef, useState } from 'react'
import '../styles/Reviews.css'

const productNames = {
  cleaner: 'Chain Cleaner (200 ml)',
  lube: 'Synthetic Chain Lube (200 ml)',
  all: '200 ml Duo System'
}

const MARQUEE_SPEED = 45 // px per second

function validateReview(values) {
  const nextErrors = {}

  if (!values.name.trim()) nextErrors.name = 'Please enter your name.'
  if (!values.rating) nextErrors.rating = 'Please select a star rating.'

  return nextErrors
}

function Reviews() {
  const [reviews, setReviews] = useState([
    {
      name: 'Rider A',
      product: 'cleaner',
      message: 'Cut through road dirt in a single pass and left my chain looking clean.',
      isSample: true
    },
    {
      name: 'Rider B',
      product: 'lube',
      message: 'My chain runs noticeably quieter after using this lubricant.',
      isSample: true
    },
    {
      name: 'Rider C',
      product: 'all',
      message: 'Both products are easy to carry and make chain maintenance simple.',
      isSample: true
    },
    {
      name: 'Rider D',
      product: 'cleaner',
      message: 'A useful product for regular motorcycle chain cleaning.',
      isSample: true
    },
    {
      name: 'Rider E',
      product: 'lube',
      message: 'Easy to apply and helps keep my chain properly lubricated.',
      isSample: true
    },
    {
      name: 'Rider F',
      product: 'all',
      message: 'A simple two-step routine for keeping my motorcycle chain in good condition.',
      isSample: true
    }
  ])

  const [name, setName] = useState('')
  const [product, setProduct] = useState('all')
  const [message, setMessage] = useState('')
  const [rating, setRating] = useState(0)
  const [errors, setErrors] = useState({})
  const [toastMessage, setToastMessage] = useState('')
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [isPaused, setIsPaused] = useState(false)

  const trackRef = useRef(null)
  const positionRef = useRef(0)
  const directionRef = useRef(-1)
  const lastTimeRef = useRef(0)

  const clearToast = useCallback(() => setToastMessage(''), [])

  useEffect(() => {
    if (!toastMessage) return
    const timer = setTimeout(clearToast, 5000)
    return () => clearTimeout(timer)
  }, [toastMessage, clearToast])

  // Continuous, seamless infinite loop
  useEffect(() => {
    const track = trackRef.current
    if (!track || isFormOpen || isPaused || reviews.length < 2) return undefined
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined
    }

    let frame
    const animate = (time) => {
      if (!lastTimeRef.current) lastTimeRef.current = time
      const delta = Math.min((time - lastTimeRef.current) / 1000, 0.1)
      lastTimeRef.current = time

      const first = track.children[0]
      const cloneStart = track.children[reviews.length]
      const setWidth = first && cloneStart ? cloneStart.offsetLeft - first.offsetLeft : 0

      if (setWidth > 0) {
        positionRef.current =
          (positionRef.current + directionRef.current * MARQUEE_SPEED * delta + setWidth) % setWidth
        track.style.transform = `translate3d(${-positionRef.current}px, 0, 0)`
      }

      frame = requestAnimationFrame(animate)
    }

    frame = requestAnimationFrame(animate)
    return () => {
      cancelAnimationFrame(frame)
      lastTimeRef.current = 0
    }
  }, [isFormOpen, isPaused, reviews.length])

  useEffect(() => {
    if (!isFormOpen) return undefined
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setIsFormOpen(false)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [isFormOpen])

  function openForm() {
    setErrors({})
    setIsFormOpen(true)
  }

  function closeForm() {
    setIsFormOpen(false)
    setErrors({})
  }

  function handleSubmit(e) {
    e.preventDefault()

    const nextErrors = validateReview({ name, rating })
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    const newReview = {
      id: Date.now(),
      name: name.trim(),
      product,
      message: message.trim(),
      rating,
      isSample: false
    }

    setReviews((current) => [newReview, ...current])
    positionRef.current = 0
    directionRef.current = -1
    if (trackRef.current) trackRef.current.style.transform = 'translate3d(0, 0, 0)'

    setName('')
    setProduct('all')
    setMessage('')
    setRating(0)
    setErrors({})
    setIsFormOpen(false)
    setToastMessage('Your review has been added!')
  }

  const slides = reviews.length > 0 ? [...reviews, ...reviews] : []

  return (
    <section className="reviews reviews-section-block" id="reviews">
      <div className="reviews-list">
        <div className="reviews-container">
          <div className="reviews-top reviews-top-home">
            <div>
              <p className="reviews-label">CUSTOMER REVIEWS</p>
              <h2>Rider Reviews &amp; <span className="reviews-title-accent">Feedback</span></h2>
              <p>See how riders use H. eight for their motorcycle chain care.</p>
            </div>

            <button type="button" className="reviews-button" onClick={openForm}>
              Write a Review
            </button>
          </div>

          <div
            className="reviews-carousel"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onFocus={() => setIsPaused(true)}
            onBlur={() => setIsPaused(false)}
          >
            <button
              type="button"
              className="reviews-carousel-arrow reviews-carousel-arrow-prev"
              onClick={() => { directionRef.current = -1 }}
              aria-label="Scroll reviews backwards"
            >
              &#8249;
            </button>

            <div className="reviews-carousel-viewport">
              <div className="reviews-carousel-track" ref={trackRef}>
                {slides.map((review, index) => (
                  <div
                    className="review-card reviews-carousel-card"
                    key={`${review.id || `${review.name}-${review.product}-${review.message}`}-${index}`}
                  >
                    <div>
                      <div className="review-card-top">
                        <span>{productNames[review.product]}</span>
                        {!review.isSample && <small>New Review</small>}
                      </div>
                      {review.rating > 0 && (
                        <div className="review-card-stars" aria-label={`${review.rating} out of 5 stars`}>
                          {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
                        </div>
                      )}
                      {review.message && <p className="review-message">"{review.message}"</p>}
                    </div>
                    <div className="review-card-bottom">
                      <strong>{review.name}</strong>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              className="reviews-carousel-arrow reviews-carousel-arrow-next"
              onClick={() => { directionRef.current = 1 }}
              aria-label="Scroll reviews forwards"
            >
              &#8250;
            </button>
          </div>
        </div>
      </div>

      {isFormOpen && (
        <div className="review-modal" role="dialog" aria-modal="true" aria-label="Write a review">
          <button
            type="button"
            className="review-modal-backdrop"
            aria-label="Close review form"
            onClick={closeForm}
          />
          <div className="review-modal-panel">
            <button type="button" className="review-modal-close" onClick={closeForm} aria-label="Close form">
              &times;
            </button>

            <form className="review-form review-modal-form" onSubmit={handleSubmit} noValidate>
              <p className="reviews-label">SHARE YOUR EXPERIENCE</p>
              <h2>Submit a Review</h2>

              <div className={`review-field${errors.name ? ' has-error' : ''}`}>
                <label htmlFor="review-name">Name</label>
                <input
                  id="review-name"
                  type="text"
                  onChange={(e) => {
                    setName(e.target.value)
                    setErrors((current) => ({ ...current, name: undefined }))
                  }}
                  placeholder="Enter your name"
                  value={name}
                  aria-required="true"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'review-name-error' : undefined}
                />
                {errors.name && <span className="form-error" id="review-name-error">{errors.name}</span>}
              </div>

              <div className="review-field">
                <label>Product Used</label>
                <select value={product} onChange={(e) => setProduct(e.target.value)}>
                  <option value="all">200 ml Duo System (Cleaner + Lube)</option>
                  <option value="cleaner">Chain Cleaner (200 ml)</option>
                  <option value="lube">Synthetic Chain Lube (200 ml)</option>
                </select>
              </div>

              <div className={`review-field${errors.rating ? ' has-error' : ''}`}>
                <label>Rating</label>
                <div
                  className={`review-rating${errors.rating ? ' has-error' : ''}`}
                  role="group"
                  aria-label="Rating"
                  aria-describedby={errors.rating ? 'review-rating-error' : undefined}
                >
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      className={`review-star${rating >= star ? ' active' : ''}`}
                      onClick={() => {
                        setRating(star)
                        setErrors((current) => ({ ...current, rating: undefined }))
                      }}
                      aria-label={`${star} star${star > 1 ? 's' : ''}`}
                      aria-pressed={rating >= star}
                    >
                      ★
                    </button>
                  ))}
                  <span className="review-rating-value">{rating ? `${rating}/5` : 'Select rating'}</span>
                </div>
                {errors.rating && <span className="form-error" id="review-rating-error">{errors.rating}</span>}
              </div>

              <div className="review-field">
                <label htmlFor="review-message">Your Review (optional)</label>
                <textarea
                  id="review-message"
                  rows="4"
                  placeholder="Share your experience..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>

              <div className="review-form-actions">
                <button type="submit" className="review-submit">Post Review</button>
                <button type="button" className="review-back" onClick={closeForm}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {toastMessage && (
        <div className="toast-popup" role="status" aria-live="polite">
          <span className="toast-icon" aria-hidden="true">✓</span>
          <span className="toast-message">{toastMessage}</span>
          <button type="button" className="toast-close" onClick={clearToast} aria-label="Dismiss notification">&times;</button>
        </div>
      )}
    </section>
  )
}

export default Reviews
