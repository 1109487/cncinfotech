import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import './StudentCorner.css'

const StudentCorner = () => {
  return (
    <>
      <Helmet>
        <title>Student Corner - CNC Infotech | Study Material & Resources</title>
        <meta name="description" content="Access study materials, exam dates, results, circulars, and student login panel at CNC Infotech Student Corner." />
      </Helmet>
      <div className="student-corner-page">
        <section className="student-corner-hero">
          <div className="container">
            <h1>Student Corner</h1>
            <p>Access your study materials and resources</p>
          </div>
        </section>

        <section className="student-corner-content section">
          <div className="container">
            <div className="student-corner-grid">
              <Link to="/student-corner/study-material" className="corner-card">
                <div className="corner-icon">📚</div>
                <h3>Study Material Download</h3>
                <p>Download course materials, notes, and resources</p>
              </Link>

              <Link to="/student-corner/exam-dates" className="corner-card">
                <div className="corner-icon">📅</div>
                <h3>Exam Dates</h3>
                <p>View upcoming exam schedules and dates</p>
              </Link>

              <Link to="/student-corner/results" className="corner-card">
                <div className="corner-icon">📊</div>
                <h3>Results & Circulars</h3>
                <p>Check your exam results and circulars</p>
              </Link>

              <Link to="/student-corner/notices" className="corner-card">
                <div className="corner-icon">📢</div>
                <h3>Notices & Announcements</h3>
                <p>Important notices and announcements</p>
              </Link>

              <a
                href="https://cncdost.com/newims/student-login.php"
                className="corner-card"
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="corner-icon">🔐</div>
                <h3>Student Login Panel</h3>
                <p>Login to access your student portal</p>
              </a>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}

export default StudentCorner
