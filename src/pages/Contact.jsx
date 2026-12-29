import { useCallback, useEffect, useState } from 'react'
import '../styles/Contact.css';
import hero_bg from '../assets/contact_bg.png'

const WHATSAPP_NUMBER = '919106233544'

function Contact() {
  const initialForm = {
    name: '',
    contact: '',
    inquiryType: '',
    product: '',
    message: ''
  }

  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [toastMessage, setToastMessage] = useState('')
  const clearToast = useCallback(() => setToastMessage(''), [])

  useEffect(() => {
    if (!toastMessage) return
    const timer = setTimeout(clearToast, 5000)
    return () => clearTimeout(timer)
  }, [toastMessage, clearToast])

  function validate(values) {
    const nextErrors = {}
    const name = values.name.trim()
    const contactValue = values.contact.trim()
    const message = values.message.trim()

    if (!name) nextErrors.name = 'Please enter your full name.'
    else if (name.length < 2) nextErrors.name = 'Please enter a valid name.'

    if (!contactValue) {
      nextErrors.contact = 'Please enter a WhatsApp number.'
    } else if (!/^\+?[0-9]{7,15}$/.test(contactValue.replace(/[\s-]/g, ''))) {
      nextErrors.contact = 'Please enter a valid WhatsApp number.'
    }

    if (!values.inquiryType) nextErrors.inquiryType = 'Please select an inquiry type.'
    if (!values.product) nextErrors.product = 'Please select a product.'

    if (!message) nextErrors.message = 'Please enter your message.'
    else if (message.length < 10) nextErrors.message = 'Please add a little more detail (at least 10 characters).'

    return nextErrors
  }

  function handleChange(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: undefined }))
  }

  function handleSubmit(submit) {
    submit.preventDefault()

    const nextErrors = validate(form)
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    const inquiryText = [
      'Hello H. eight, I would like to send an inquiry:',
      '',
      `Name: ${form.name.trim()}`,
      `WhatsApp Number: ${form.contact.trim()}`,
      `Inquiry Type: ${form.inquiryType}`,
      `Product of Interest: ${form.product}`,
      `Message: ${form.message.trim()}`,
    ].join('\n')

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(inquiryText)}`
    const opened = window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
    if (!opened) {
      window.location.href = whatsappUrl
    }

    setToastMessage('Inquiry submitted successfully!')
    setForm(initialForm)
    setErrors({})
  }

  return (
    <section className="contact">
      <div className="contact-top">
        <img src={hero_bg} alt="" className="contact-hero-bg" aria-hidden="true" />
        <div className="contact-hero-overlay" aria-hidden="true" />
        <div className="contact-container">
          <p className="contact-label "><span className="contact-line"></span> CONTACT H. EIGHT </p> 
          <h1 className="contact-title">CONNECT WITH <br />OUR <span>TEAM.</span> </h1>
          <p className="contact-description">
            Reach out for product guidance, workshop bulk orders, or
            dealership inquiries on H. eight Advanced Motorcycle Chain
            Cleaner (200 ml) and H. eight 100% Synthetic Motorcycle
            Chain Lube (200 ml).
          </p>
        </div>
      </div>

      <div className="contact-container contact-content">
        <div className="contact-options">
          <div className="contact-card">
            <h3>WhatsApp Inquiry</h3>
            <p>Direct rider &amp; instant messaging</p>
            <small>
              Connect with our official WhatsApp Business number
              for instant order and product support.
            </small>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hello, I would like to know more about H. Eight products.')}`}
              target="_blank"
              rel="noreferrer"
              className="contact-button"
            >
              Start WhatsApp Inquiry
            </a>
          </div>    

          <div className="contact-social-channels" id="social-channels">
            <h3 className="contact-follow-title">FOLLOW US</h3>
            <div className="contact-follow-cards">
              <a
                href="https://www.instagram.com/h.eight.india?fqnt=OXBoNWQ0eHgycmZr"
                target="_blank"
                rel="noreferrer"
                className="contact-follow-card contact-follow-card-instagram"
                aria-label="Follow H. eight on Instagram"
              >
                <span className="contact-follow-card-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
                    <rect x="3" y="3" width="18" height="18" rx="5" stroke="#fff" strokeWidth="1.8" />
                    <circle cx="12" cy="12" r="4.1" stroke="#fff" strokeWidth="1.8" />
                    <circle cx="17.35" cy="6.65" r="1.15" fill="#fff" />
                  </svg>
                </span>
                <span className="contact-follow-card-body">
                  <span className="contact-follow-card-eyebrow">FOLLOW US ON</span>
                  <span className="contact-follow-card-name">INSTAGRAM</span>
                  <span className="contact-follow-card-handle">@h.eight.india</span>
                </span>
                <span className="contact-follow-card-arrow" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M7 17 17 7" />
                    <path d="M7 7h10v10" />
                  </svg>
                </span>
              </a>

              <a
                href="https://www.youtube.com/@h8hubbautocarebrand"
                target="_blank"
                rel="noreferrer"
                className="contact-follow-card contact-follow-card-youtube"
                aria-label="Follow H. eight on YouTube"
              >
                <span className="contact-follow-card-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="#FFFFFF">
                    <path d="M23 12s0-3.2-.4-4.7a2.5 2.5 0 0 0-1.8-1.8C19.3 5 12 5 12 5s-7.3 0-8.8.5A2.5 2.5 0 0 0 1.4 7.3C1 8.8 1 12 1 12s0 3.2.4 4.7a2.5 2.5 0 0 0 1.8 1.8c1.5.5 8.8.5 8.8.5s7.3 0 8.8-.5a2.5 2.5 0 0 0 1.8-1.8c.4-1.5.4-4.7.4-4.7Z" />
                    <path d="M9.75 15.02 15.5 12l-5.75-3.02v6.04Z" fill="#FF0000" />
                  </svg>
                </span>
                <span className="contact-follow-card-body">
                  <span className="contact-follow-card-eyebrow">FOLLOW US ON</span>
                  <span className="contact-follow-card-name">YOUTUBE</span>
                  <span className="contact-follow-card-handle">@h8hubbeautycarebrand</span>
                </span>
                <span className="contact-follow-card-arrow" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M7 17 17 7" />
                    <path d="M7 7h10v10" />
                  </svg>
                </span>
              </a>
            </div>
          </div>
        </div>

        <div className="contact-form-card">
          <h2>Send an Inquiry</h2>
          <p>Tell us which H.Eight product you are inquiring about.</p>
          <form onSubmit={handleSubmit} noValidate>
            <div className="contact-fields">
              <div className={`contact-field${errors.name ? ' has-error' : ''}`}>
                <label htmlFor="contact-name">Full Name</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  placeholder="Enter your name"
                  value={form.name}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                />
                {errors.name && <span className="form-error" id="contact-name-error">{errors.name}</span>}
              </div>
              <div className={`contact-field${errors.contact ? ' has-error' : ''}`}>
                <label htmlFor="contact-contact">WhatsApp Number</label>
                <input
                  id="contact-contact"
                  name="contact"
                  type="tel"
                  placeholder="Your WhatsApp number"
                  value={form.contact}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.contact)}
                  aria-describedby={errors.contact ? 'contact-contact-error' : undefined}
                />
                {errors.contact && <span className="form-error" id="contact-contact-error">{errors.contact}</span>}
              </div>
              <div className={`contact-field${errors.inquiryType ? ' has-error' : ''}`}>
                <label htmlFor="contact-inquiry-type">Inquiry Type</label>
                <select
                  id="contact-inquiry-type"
                  name="inquiryType"
                  value={form.inquiryType}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.inquiryType)}
                  aria-describedby={errors.inquiryType ? 'contact-inquiry-type-error' : undefined}
                >
                  <option value="" disabled>Select inquiry type</option>
                  <option value="Product Order / Purchase">Product Order / Purchase</option>
                  <option value="Chain Cleaner Specific Inquiry">Chain Cleaner Specific Inquiry</option>
                  <option value="Chain Lube Specific Inquiry">Chain Lube Specific Inquiry</option>
                  <option value="Chain Care Routine / Technical Advice">Chain Care Routine / Technical Advice</option>
                  <option value="Distribution / Retail Inquiry">Distribution / Retail Inquiry</option>
                </select>
                {errors.inquiryType && <span className="form-error" id="contact-inquiry-type-error">{errors.inquiryType}</span>}
              </div>

              <div className={`contact-field${errors.product ? ' has-error' : ''}`}>
                <label htmlFor="contact-product">Product of Interest</label>
                <select
                  id="contact-product"
                  name="product"
                  value={form.product}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.product)}
                  aria-describedby={errors.product ? 'contact-product-error' : undefined}
                >
                  <option value="" disabled>Select product</option>
                  <option value="Chain Cleaner (200 ml)">Chain Cleaner (200 ml)</option>
                  <option value="Chain Lube (200 ml)">Chain Lube (200 ml)</option>
                  <option value="Both Products (200 ml Duo)">Both Products (200 ml Duo)</option>
                </select>
                {errors.product && <span className="form-error" id="contact-product-error">{errors.product}</span>}
              </div>
            </div>
            <div className={`contact-field contact-message${errors.message ? ' has-error' : ''}`}>
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                rows="4"
                placeholder="Share your motorcycle model, chain type or order quantity..."
                value={form.message}
                onChange={handleChange}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
              ></textarea>
              {errors.message && <span className="form-error" id="contact-message-error">{errors.message}</span>}
            </div>
            <button type="submit" className="contact-button"> Send Inquiry <span>↗</span></button>
          </form>
        </div>
      </div>

      {toastMessage && (
        <div className="toast-popup" role="status" aria-live="polite">
          <span className="toast-icon" aria-hidden="true">✓</span>
          <span className="toast-message">{toastMessage}</span>
          <button type="button" className="toast-close" onClick={clearToast} aria-label="Dismiss notification">✕</button>
        </div>
      )}
    </section>
  )
}

export default Contact;