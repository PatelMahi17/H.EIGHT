import { useCallback, useEffect, useState } from 'react'
import '../styles/Reviews.css'

const productNames = {
  cleaner: 'Chain Cleaner (200 ml)',
  lube: 'Synthetic Chain Lube (200 ml)',
  all: '200 ml Duo System'
}

function validateReview(values) {
  const nextErrors = {}

  if (!values.name.trim()) nextErrors.name = 'Please enter your name.'
  if (!values.rating) nextErrors.rating = 'Please select a star rating.'

  return nextErrors
}

function getCardsPerView(width) {
  if (width <= 576) return 1
  if (width <= 1100) return 2
  return 3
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
  const [currentIndex, setCurrentIndex] = useState(0)
  const [cardsPerView, setCardsPerView] = useState(() =>
    typeof window !== 'undefined' ? getCardsPerView(window.innerWidth) : 3
  )

  const clearToast = useCallback(() => setToastMessage(''), [])

  useEffect(() => {
    if (!toastMessage) return
    const timer = setTimeout(clearToast, 5000)
    return () => clearTimeout(timer)
  }, [toastMessage, clearToast])

  useEffect(() => {
    const onResize = () => setCardsPerView(getCardsPerView(window.innerWidth))
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const maxIndex = Math.max(0, reviews.length - cardsPerView)

  useEffect(() => {
    setCurrentIndex((prev) => Math.min(prev, maxIndex))
  }, [maxIndex])

  useEffect(() => {
    if (isFormOpen || isPaused || maxIndex <= 0) return undefined
    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) return undefined
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1))
    }, 3500)
    return () => clearInterval(timer)
  }, [isFormOpen, isPaused, maxIndex])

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
    setCurrentIndex(0)

    setName('')
    setProduct('all')
    setMessage('')
    setRating(0)
    setErrors({})
    setIsFormOpen(false)
    setToastMessage('Your review has been added!')
  }

  function prevSlide() {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1))
  }

  function nextSlide() {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1))
  }

  const gap = cardsPerView === 1 ? 0 : cardsPerView === 2 ? 16 : 22

  const trackStyle = {
    transform: `translateX(-${currentIndex * (100 / cardsPerView)}%)`,
    gap: `${gap}px`
  }

  const cardStyle = {
    flex: `0 0 calc(${100 / cardsPerView}% - ${(cardsPerView - 1) * gap / cardsPerView}px)`
  }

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
              onClick={prevSlide}
              aria-label="Previous reviews"
            >
              &#8249;
            </button>

            <div className="reviews-carousel-viewport">
              <div className="reviews-carousel-track" style={trackStyle}>
                {reviews.map((review) => (
                  <div
                    className="review-card reviews-carousel-card"
                    key={review.id || `${review.name}-${review.product}-${review.message}`}
                    style={cardStyle}
                  >
                    <div>
                      <div className="review-card-top">
                        <span>{productNames[review.product]}</span>
                        <small>{review.isSample ? 'Sample Review' : 'New Review'}</small>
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
              onClick={nextSlide}
              aria-label="Next reviews"
            >
              &#8250;
            </button>
          </div>

          <div className="reviews-carousel-dots" aria-label="Review position">
            {Array.from({ length: maxIndex + 1 }).map((_, index) => (
              <button
                key={index}
                type="button"
                className={`reviews-carousel-dot${index === currentIndex ? ' active' : ''}`}
                onClick={() => setCurrentIndex(index)}
                aria-label={`Go to review group ${index + 1}`}
                aria-pressed={index === currentIndex}
              />
            ))}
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
