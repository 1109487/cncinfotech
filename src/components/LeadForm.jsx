import { useState } from 'react'
import './LeadForm.css'

const LeadForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    course: '',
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
    // Here you would typically send the data to your backend/API
    console.log('Form submitted:', formData)
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({
        name: '',
        email: '',
        phone: '',
        course: '',
        message: ''
      })
    }, 3000)
  }

  return (
    <section className="lead-form section">
      <div className="container">
        <div className="lead-form-content">
          <div className="lead-form-text">
            <h2>ADMISSION GOING ON</h2>
            <h3>Find Your Best Course With Us</h3>
            <p>
              Quality technologies via fully tested methods of empowerment. Proactively disseminate web enabled best practices after cross functional expertise.
            </p>
            <div className="lead-form-features">
              <div className="feature-item">
                <span className="feature-icon">✓</span>
                <span>Expert Instructors</span>
              </div>
              <div className="feature-item">
                <span className="feature-icon">✓</span>
                <span>35+ Courses Available</span>
              </div>
              <div className="feature-item">
                <span className="feature-icon">✓</span>
                <span>Flexible Learning</span>
              </div>
            </div>
          </div>
          <div className="lead-form-box">
            <h3>Get Started Today</h3>
            <p>Fill out the form and we'll get back to you</p>
            {submitted ? (
              <div className="form-success">
                <span className="success-icon">✓</span>
                <p>Thank you! We'll contact you soon.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="lead-form-form">
                <div className="form-group">
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <input
                    type="email"
                    name="email"
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Your Phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <select
                    name="course"
                    value={formData.course}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select a Course</option>
                    <option value="dca-versatile">DCA (Versatile)</option>
                    <option value="dca-professional">DCA (Professional)</option>
                    <option value="dca-designer">DCA (Designer)</option>
                    <option value="web-development">Web Development</option>
                    <option value="digital-marketing">Digital Marketing</option>
                    <option value="graphic-designing">Graphic Designing</option>
                    <option value="fullstack-mern">FullStack - MERN</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div className="form-group">
                  <textarea
                    name="message"
                    placeholder="Your Message (Optional)"
                    value={formData.message}
                    onChange={handleChange}
                    rows="4"
                  ></textarea>
                </div>
                <button type="submit" className="btn btn-primary">
                  Submit Inquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default LeadForm
