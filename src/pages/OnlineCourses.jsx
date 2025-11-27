import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import './OnlineCourses.css'

const OnlineCourses = () => {
  const onlineCourses = [
    {
      id: 1,
      name: 'MERN Full Stack',
      description: 'Complete web development with MongoDB, Express, React, and Node.js',
      features: ['Recorded Videos', 'Live Zoom Classes', 'Study Material', 'Certificate'],
      image: '🌐'
    },
    {
      id: 2,
      name: 'Digital Marketing',
      description: 'Master SEO, SEM, social media marketing, and digital advertising',
      features: ['Recorded Videos', 'Live Zoom Classes', 'Study Material', 'Certificate'],
      image: '📱'
    },
    {
      id: 3,
      name: 'Graphic Designing',
      description: 'Learn Adobe Photoshop, Illustrator, and CorelDRAW online',
      features: ['Recorded Videos', 'Live Zoom Classes', 'Study Material', 'Certificate'],
      image: '🎨'
    },
    {
      id: 4,
      name: 'Python Programming',
      description: 'Python from basics to advanced for data science and web development',
      features: ['Recorded Videos', 'Live Zoom Classes', 'Study Material', 'Certificate'],
      image: '🐍'
    },
    {
      id: 5,
      name: 'Web Development',
      description: 'HTML, CSS, JavaScript, and modern web development frameworks',
      features: ['Recorded Videos', 'Live Zoom Classes', 'Study Material', 'Certificate'],
      image: '💻'
    },
    {
      id: 6,
      name: 'Data Analytics',
      description: 'Data analysis, visualization, and business intelligence tools',
      features: ['Recorded Videos', 'Live Zoom Classes', 'Study Material', 'Certificate'],
      image: '📊'
    }
  ]

  return (
    <>
      <Helmet>
        <title>Online Courses - CNC Infotech | Learn from Anywhere</title>
        <meta name="description" content="Enroll in online courses at CNC Infotech. Access recorded videos, live Zoom classes, study materials, and earn certificates from the comfort of your home." />
      </Helmet>
      <div className="online-courses-page">
        <section className="online-courses-hero">
          <div className="container">
            <h1>Online Courses</h1>
            <p>Learn from anywhere, anytime</p>
          </div>
        </section>

        <section className="online-courses-content section">
          <div className="container">
            <div className="online-intro">
              <h2>Why Choose Our Online Courses?</h2>
              <p>
                Our online courses provide the same quality education as our classroom programs, with the flexibility to learn at your own pace. Access recorded videos, attend live Zoom classes, download study materials, and earn recognized certificates.
              </p>
            </div>

            <div className="course-features">
              <div className="feature-item">
                <div className="feature-icon">📹</div>
                <h3>Recorded Videos</h3>
                <p>Access course videos anytime, anywhere</p>
              </div>
              <div className="feature-item">
                <div className="feature-icon">💻</div>
                <h3>Live Zoom Classes</h3>
                <p>Interactive live sessions with expert trainers</p>
              </div>
              <div className="feature-item">
                <div className="feature-icon">📚</div>
                <h3>Study Material</h3>
                <p>Download notes, assignments, and resources</p>
              </div>
              <div className="feature-item">
                <div className="feature-icon">📜</div>
                <h3>Certificate</h3>
                <p>Earn recognized certificates upon completion</p>
              </div>
            </div>

            <div className="courses-grid">
              {onlineCourses.map(course => (
                <div key={course.id} className="course-card">
                  <div className="course-image">
                    <span className="course-emoji">{course.image}</span>
                  </div>
                  <div className="course-content">
                    <h3>{course.name}</h3>
                    <p className="course-description">{course.description}</p>
                    <ul className="course-features-list">
                      {course.features.map((feature, idx) => (
                        <li key={idx}>✓ {feature}</li>
                      ))}
                    </ul>
                    <Link to="/contact" className="btn btn-primary">
                      Enroll Now
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  )
}

export default OnlineCourses
