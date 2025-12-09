import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import './Contact.css'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    message: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({ name: '', email: '', phone: '', address: '', message: '' })
    }, 3000)
  }

  return (
    <>
      <Helmet>
        <title>Contact CNC Infotech – We're Here to Help You Grow</title>
        <meta name="description" content="Contact CNC Infotech for course inquiries, admissions, and career counseling. Located in Malviya Nagar, Jaipur. Call +91-9649900725 or email cncdost@gmail.com" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ContactPage",
            "name": "CNC Infotech Contact",
            "description": "Contact CNC Infotech for course inquiries"
          })}
        </script>
      </Helmet>
      <div className="contact-page">
        <section className="contact-hero">
          <div className="container">
            <h1>Contact CNC Infotech – We're Here to Help You Grow</h1>
          </div>
        </section>

        <section className="contact-content section">
          <div className="container">
            <div className="contact-wrapper">
              <div className="contact-form-section">
                <h2>Contact Form</h2>
                {submitted ? (
                  <div className="form-success">
                    <span className="success-icon">✓</span>
                    <p>Thank you! We'll contact you soon.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="contact-form">
                    <div className="form-group">
                      <label>Name</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label>Email ID</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label>Mobile Number</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label>Address</label>
                      <input
                        type="text"
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label>Message Box</label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows="5"
                        required
                      ></textarea>
                    </div>
                    <button type="submit" className="btn btn-primary">
                      Submit
                    </button>
                  </form>
                )}
              </div>

              <div className="contact-info-section">
                <h2>Institute Contact Details</h2>
                <div className="contact-details">
                  <div className="contact-item">
                    <div className="contact-icon">📍</div>
                    <div>
                      <h3>Address</h3>
                      <p>
                        3/322 Near Sabji Mandi, Sector 3<br />
                        Malviya Nagar, Jaipur 302017
                      </p>
                    </div>
                  </div>
                  <div className="contact-item">
                    <div className="contact-icon">📞</div>
                    <div>
                      <h3>Phone</h3>
                      <p>
                        <a href="tel:+919649900725">+91-9649900725</a>
                      </p>
                    </div>
                  </div>
                  <div className="contact-item">
                    <div className="contact-icon">📧</div>
                    <div>
                      <h3>Email</h3>
                      <p>
                        <a href="mailto:cncdost@gmail.com">cncdost@gmail.com</a>
                      </p>
                    </div>
                  </div>
                  <div className="contact-item">
                    <div className="contact-icon">💬</div>
                    <div>
                      <h3>WhatsApp</h3>
                      <p>
                        <a href="https://wa.me/919649900725" target="_blank" rel="noopener noreferrer">
                          +91-9649900725
                        </a>
                      </p>
                    </div>
                  </div>
                </div>

                <div className="map-section">
                  <h3>Reach Us</h3>
                  <div className="map-container">
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3559.7048288191713!2d75.81444537489283!3d26.849339062812074!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396db60d735eba59%3A0x1d5189a83a258568!2sCNC%20INFOTECH%20RS-CIT%20Center!5e0!3m2!1sen!2sin!4v1765254382246!5m2!1sen!2sin"
                      width="100%"
                      height="450"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title="CNC Infotech Location"
                    ></iframe>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}

export default Contact