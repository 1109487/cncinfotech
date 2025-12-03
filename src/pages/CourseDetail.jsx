import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { getCourseBySlug } from '../data/coursesData'
import './CourseDetail.css'

const CourseDetail = () => {
  const { slug } = useParams()
  const course = getCourseBySlug(slug)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    message: ''
  })
  const [submitted, setSubmitted] = useState(false)

  if (!course) {
    return (
      <div className="course-detail-page">
        <div className="container">
          <div className="not-found">
            <h1>Course Not Found</h1>
            <p>The course you're looking for doesn't exist.</p>
            <Link to="/courses" className="btn btn-primary">Back to Courses</Link>
          </div>
        </div>
      </div>
    )
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Enrollment form submitted:', { ...formData, course: course.name })
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({ name: '', email: '', phone: '', address: '', message: '' })
    }, 3000)
  }

  // Get course image URL - use imageUrl if available
  const courseImageUrl = course.imageUrl || null
  
  // Build background style
  const heroStyle = {
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
    color: 'white',
    padding: '60px 0',
    position: 'relative',
    minHeight: '400px'
  }
  
  if (courseImageUrl) {
    // Use image as background with gradient fallback
    // CSS url() handles spaces in quoted paths
    heroStyle.backgroundImage = `url('${courseImageUrl}'), linear-gradient(135deg, var(--primary-color), var(--secondary-color))`
  } else {
    // Use gradient only
    heroStyle.background = 'linear-gradient(135deg, var(--primary-color), var(--secondary-color))'
  }

  return (
    <>
      <Helmet>
        <title>{course.name} - CNC Infotech | Course Details</title>
        <meta name="description" content={course.description} />
      </Helmet>
      <div className="course-detail-page">
        <section 
          className="course-detail-hero"
          style={heroStyle}
        >
          <div className="hero-overlay"></div>
          <div className="container">
            <div className="course-hero-content">
              <div className="course-hero-text">
                <span className="course-category-badge">{course.category}</span>
                <h1>{course.name}</h1>
                <p className="course-description">{course.description}</p>
                <div className="course-meta-info">
                  <span>⏱️ Duration: {course.duration}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="course-detail-content section">
          <div className="container">
            <div className="course-detail-grid">
              <div className="course-detail-main">
                <div className="detail-section">
                  <h2>Course Details</h2>
                  <p>{course.details}</p>
                </div>

                <div className="detail-section">
                  <h2>Who Can Do It?</h2>
                  <ul className="feature-list">
                    {course.whoCanDo.map((item, index) => (
                      <li key={index}>
                        <span className="check-icon">✓</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="detail-section">
                  <h2>Why To Do It?</h2>
                  <ul className="feature-list">
                    {course.whyToDo.map((item, index) => (
                      <li key={index}>
                        <span className="check-icon">✓</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="detail-section">
                  <h2>Course Syllabus</h2>
                  <div className="syllabus-list">
                    {course.syllabus.map((topic, index) => (
                      <div key={index} className="syllabus-item">
                        <span className="syllabus-number">{index + 1}</span>
                        <span className="syllabus-topic">{topic}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="course-enroll-sidebar">
                <div className="enroll-form-card">
                  <h3>Enroll Now</h3>
                  {submitted ? (
                    <div className="form-success">
                      <span className="success-icon">✓</span>
                      <p>Thank you! We'll contact you soon.</p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="enroll-form">
                      <input type="hidden" name="course" value={course.name} />
                      <div className="form-group">
                        <label>Name *</label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          placeholder="Enter your name"
                        />
                      </div>
                      <div className="form-group">
                        <label>Email *</label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          placeholder="Enter your email"
                        />
                      </div>
                      <div className="form-group">
                        <label>Phone *</label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          required
                          placeholder="Enter your phone"
                        />
                      </div>
                      <div className="form-group">
                        <label>Address</label>
                        <input
                          type="text"
                          name="address"
                          value={formData.address}
                          onChange={handleChange}
                          placeholder="Enter your address"
                        />
                      </div>
                      <div className="form-group">
                        <label>Message</label>
                        <textarea
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          rows="3"
                          placeholder="Any questions or comments?"
                        ></textarea>
                      </div>
                      <button type="submit" className="btn btn-primary">
                        Submit Enrollment
                      </button>
                    </form>
                  )}
                </div>

                <div className="course-info-card">
                  <h4>Course Information</h4>
                  <div className="info-item">
                    <strong>Duration:</strong>
                    <span>{course.duration}</span>
                  </div>
                  <div className="info-item">
                    <strong>Category:</strong>
                    <span>{course.category}</span>
                  </div>
                  <div className="info-item">
                    <strong>Certificate:</strong>
                    <span>Yes</span>
                  </div>
                  <div className="info-item">
                    <strong>Placement:</strong>
                    <span>Assistance Available</span>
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

export default CourseDetail
