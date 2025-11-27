import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import './Support.css'

const Support = () => {
  const [activeFAQ, setActiveFAQ] = useState(null)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    query: '',
    category: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const faqs = [
    {
      id: 1,
      question: 'What courses does CNC Infotech offer?',
      answer: 'CNC Infotech offers Diploma Courses (DCA variants, DFA), Government Courses (RS-CIT, RS-CFA, etc.), Certificate Courses (Web Development, Digital Marketing, Graphic Designing, etc.), and Programming Courses (C, C++, Java, Python, React, etc.).'
    },
    {
      id: 2,
      question: 'How long are the courses?',
      answer: 'Course duration varies from 2 months to 6 months depending on the course. Certificate courses are typically 2-3 months, while Diploma courses are 6 months.'
    },
    {
      id: 3,
      question: 'Do you provide placement assistance?',
      answer: 'Yes, CNC Infotech has a dedicated placement cell that provides resume building, interview preparation, and connects students with IT companies for job opportunities.'
    },
    {
      id: 4,
      question: 'Are the certificates recognized?',
      answer: 'Yes, we provide government and industry-recognized certificates that are accepted by employers across India.'
    },
    {
      id: 5,
      question: 'What is the fee structure?',
      answer: 'Fee structure varies by course. Please contact us for detailed information about course fees and payment options.'
    },
    {
      id: 6,
      question: 'Do you offer online courses?',
      answer: 'Yes, we offer online courses with recorded videos, live Zoom classes, and study materials. Check our Online Courses page for more details.'
    }
  ]

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Support form submitted:', formData)
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({ name: '', email: '', phone: '', query: '', category: '' })
    }, 3000)
  }

  return (
    <>
      <Helmet>
        <title>Support - CNC Infotech | FAQ & Help Center</title>
        <meta name="description" content="Get support for your queries at CNC Infotech. FAQ section, technical support, course assistance, and certificate verification." />
      </Helmet>
      <div className="support-page">
        <section className="support-hero">
          <div className="container">
            <h1>Support</h1>
            <p>We're here to help you</p>
          </div>
        </section>

        <section className="support-content section">
          <div className="container">
            <div className="support-sections">
              <div className="faq-section">
                <h2>Frequently Asked Questions</h2>
                <div className="faq-list">
                  {faqs.map(faq => (
                    <div key={faq.id} className="faq-item">
                      <button
                        className={`faq-question ${activeFAQ === faq.id ? 'active' : ''}`}
                        onClick={() => setActiveFAQ(activeFAQ === faq.id ? null : faq.id)}
                      >
                        {faq.question}
                        <span className="faq-icon">{activeFAQ === faq.id ? '−' : '+'}</span>
                      </button>
                      {activeFAQ === faq.id && (
                        <div className="faq-answer">
                          <p>{faq.answer}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="support-form-section">
                <h2>Contact Support</h2>
                <div className="support-categories">
                  <div className="support-category">
                    <h3>📞 Technical Support</h3>
                    <p>Get help with technical issues</p>
                  </div>
                  <div className="support-category">
                    <h3>📚 Course Assistance</h3>
                    <p>Questions about courses and curriculum</p>
                  </div>
                  <div className="support-category">
                    <h3>📜 Certificate Verification</h3>
                    <p>Verify your certificate authenticity</p>
                  </div>
                </div>

                {submitted ? (
                  <div className="form-success">
                    <span className="success-icon">✓</span>
                    <p>Thank you! We'll get back to you soon.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="support-form">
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
                      <label>Category</label>
                      <select
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        required
                      >
                        <option value="">Select Category</option>
                        <option value="technical">Technical Support</option>
                        <option value="course">Course Assistance</option>
                        <option value="certificate">Certificate Verification</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>Query</label>
                      <textarea
                        name="query"
                        value={formData.query}
                        onChange={handleChange}
                        rows="5"
                        required
                      ></textarea>
                    </div>
                    <button type="submit" className="btn btn-primary">
                      Submit Query
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}

export default Support
