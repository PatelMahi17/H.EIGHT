import '../styles/Contact.css';

function Contact() {
  function handleSubmit(submit) {
    submit.preventDefault()
    alert("Inquiry submitted successfully!")
  }

  return (
    <section className="contact">
      <div className="contact-top">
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
            <p className="contact-button">Start WhatsApp Inquiry</p>
          </div>    
          <div className="contact-card">
            <h3>Official Email</h3>
            <p>Official Brand Email Address</p>
            <small>
              For general inquiries, partnership connections
              and business-related discussions.
            </small>
            <a href="mailto:h8_EMAIL@example.com" className="contact-email"> h8_EMAIL@example.com </a>  
          </div>

          <div className="contact-card">
            <h3>Social Channels</h3>
            <div className="contact-socials">
              <a
                href="https://www.instagram.com/h.eight.india?fqnt=OXBoNWQ0eHgycmZr"
                target="_blank"
                rel="noreferrer"
                className="contact-social-link contact-social-instagram"
                aria-label="Instagram"
              >
                <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
                  <defs>
                    <linearGradient id="instaGradient" x1="0" y1="1" x2="1" y2="0">
                      <stop offset="0%" stopColor="#FEDA75" />
                      <stop offset="25%" stopColor="#FA7E1E" />
                      <stop offset="50%" stopColor="#D62976" />
                      <stop offset="75%" stopColor="#962FBF" />
                      <stop offset="100%" stopColor="#4F5BD5" />
                    </linearGradient>
                  </defs>
                  <rect x="2" y="2" width="20" height="20" rx="6" fill="url(#instaGradient)" />
                  <rect x="6" y="6" width="12" height="12" rx="4" fill="none" stroke="#fff" strokeWidth="2" />
                  <circle cx="12" cy="12" r="3.2" fill="none" stroke="#fff" strokeWidth="2" />
                  <circle cx="17" cy="7" r="1.2" fill="#fff" />
                </svg>
              </a>

              <button
                type="button"
                className="contact-social-link contact-social-youtube"
                aria-label="YouTube"
              >
                <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
                  <rect x="2" y="5" width="20" height="14" rx="5" fill="#FF0000" />
                  <path d="M10 9l6 3-6 3z" fill="#fff" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        <div className="contact-form-card">
          <h2>Send an Inquiry</h2>
          <p>Tell us which H. eight product you are inquiring about.</p>
          <form onSubmit={handleSubmit}>
            <div className="contact-fields">
              <div className="contact-field">
                <label>Full Name</label>
                <input  type="text" placeholder="Enter your name" required/>
              </div>
              <div className="contact-field">
                <label>Email or WhatsApp</label>
                <input type="text" placeholder="Your preferred contact"required/>
              </div>
              <div className="contact-field">
                <label>Inquiry Type</label>
                <select required defaultValue="">
                  <option value="" disabled>Select inquiry type</option>
                  <option>Product Usage &amp; Compatibility</option>
                  <option>Order Inquiry</option>
                  <option>Dealership Inquiry</option>
                  <option>Other</option>
                </select>
              </div>

              <div className="contact-field">
                <label>Product of Interest</label>
                <select required defaultValue="">
                  <option value="" disabled>Select product</option>
                  <option>Chain Cleaner (200 ml)</option>
                  <option>Chain Lube (200 ml)</option>
                  <option>Both Products (200 ml Duo)</option>
                </select>
              </div>
            </div>
            <div className="contact-field contact-message">
              <label>Message</label>
              <textarea rows="4" 
              placeholder="Share your motorcycle model, chain type, or order quantity..." required> </textarea>
            </div>
            <button type="submit" className="contact-button"> Send Inquiry <span>↗</span></button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact;