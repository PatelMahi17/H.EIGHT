import { useState } from 'react'
import '../styles/Reviews.css'

const productNames = {
  cleaner: 'Chain Cleaner (200 ml)',
  lube: 'Synthetic Chain Lube (200 ml)',
  all: '200 ml Duo System'
}

function Reviews() {
  const [filter, setFilter] = useState('all')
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

  function handleSubmit(e) {
    e.preventDefault()

    const newReview = {
      name,
      product,
      message,
      isSample: false
    }

    setReviews([newReview, ...reviews])

    setName('')
    setProduct('all')
    setMessage('')

    alert('Your review has been added!')
  }

  const filteredReviews = reviews.filter((review) =>
    filter === 'all' || review.product === filter || review.product === 'all'
  )

  return (
    <section className="reviews">

      <div className="reviews-hero">
        <div className="reviews-container">
          <div className="reviews-heading">
            <p className="reviews-label"><span className="reviews-line"></span> CUSTOMER REVIEWS · SAMPLE CONTENT</p>
            <h1> RIDER REVIEWS &amp; <span>FEEDBACK.</span> </h1>
            <p className="reviews-description">
              See how riders use H. eight Advanced Motorcycle Chain Cleaner
              (200 ml) and H. eight 100% Synthetic Motorcycle Chain Lube
              (200 ml) for their motorcycle chain care.
            </p>

            <a href="#write-review" className="reviews-button"> Write a Review ↗  </a>
            <p className="sample-note"> Sample reviews — awaiting verified rider submissions. </p>            
          </div>
        </div>
      </div>

      <div className="reviews-list">
        <div className="reviews-container">
          <div className="reviews-top">
            <div>
              <h2>Feedback</h2>
              <p>Filter reviews by H. eight product.</p>
            </div>

            <div className="review-filters">
              <button className={filter === 'all' ? 'active' : ''}  onClick={() => setFilter('all')}>All Reviews</button>
              <button className={filter === 'cleaner' ? 'active' : ''} onClick={() => setFilter('cleaner')}> Chain Cleaner </button>
              <button  className={filter === 'lube' ? 'active' : ''}  onClick={() => setFilter('lube')} > Synthetic Lube </button>
            </div>
          </div>

          <div className="reviews-grid">
            {filteredReviews.map((review) => (
              <div className="review-card" key={review.name + review.message}>
                <div>
                  <div className="review-card-top">
                    <span>{productNames[review.product]}</span>
                    <small> {review.isSample ? 'Sample Review' : 'New Review'} </small>
                  </div>
                  <p className="review-message"> "{review.message}" </p>  
                </div>
                <div className="review-card-bottom">  <strong>{review.name}</strong>  </div>
              </div>
            ))}
          </div>

          {filteredReviews.length === 0 && (
            <p className="no-reviews">No reviews available.</p>
          )}
        </div>
      </div>

      <div className="write-review" id="write-review">
        <form className="review-form" onSubmit={handleSubmit}>
          <p className="reviews-label">SHARE YOUR EXPERIENCE</p>
          <h2>Submit a Review</h2>
          <div className="review-field">
            <label>Name</label>              
            <input type="text" onChange={(e) => setName(e.target.value)}  placeholder="Enter your name" value={name}  required  />
          </div>    
          <div className="review-field">
            <label>Product Used</label>
            <select value={product} onChange={(e) => setProduct(e.target.value)} >
              <option value="all">200 ml Duo System (Cleaner + Lube)</option>
              <option value="cleaner">Chain Cleaner (200 ml)</option>
              <option value="lube">Synthetic Chain Lube (200 ml)</option>
            </select>
          </div>

          <div className="review-field">
            <label>Your Review</label>
            <textarea rows="4" placeholder="Share your experience..."  value={message}  onChange={(e) => setMessage(e.target.value)} required />
          </div>    
          <button type="submit" className="review-submit"> Post Review ↗ </button>    
        </form>
      </div>
    </section>
  )
}

export default Reviews;