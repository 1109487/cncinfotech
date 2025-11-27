import { useState } from 'react'
import './CTASection.css'

const CTASection = () => {
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    query: ''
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
      setShowForm(false)
      setFormData({ name: '', email: '', phone: '', query: '' })
    }, 3000)
  }

  return (
    <>
      <section className="cta-section section">
        <div className="container">
          <div className="cta-content">
            <h2>Start Your Career in IT Today – Book a Free Counseling Session</h2>
            <button className="btn btn-primary" onClick={() => setShowForm(true)}>
              Request Callback
            </button>
          </div>
        </div>
      </section>

      {showForm && (
        <div className="modal-overlay" onClick={() => setShowForm(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowForm(false)}>×</button>
            <h3>Request More Information</h3>
            {submitted ? (
              <div className="form-success">
                <span className="success-icon">✓</span>
                <p>Thank you! We'll contact you soon.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="callback-form">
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
                  <label>Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Query</label>
                  <textarea
                    name="query"
                    value={formData.query}
                    onChange={handleChange}
                    rows="4"
                    required
                  ></textarea>
                </div>
                <button type="submit" className="btn btn-primary">
                  Submit
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  )
}

export default CTASection
