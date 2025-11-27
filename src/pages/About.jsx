import { Helmet } from 'react-helmet-async'
import './About.css'

const About = () => {
  return (
    <>
      <Helmet>
        <title>About CNC Infotech – 22 Years of Excellence in Computer Education</title>
        <meta name="description" content="CNC Infotech Skill Development Private Limited - A trusted name in computer education in Jaipur for over 22 years. Empowering students with practical IT skills." />
      </Helmet>
      <div className="about-page">
        <section className="about-hero">
          <div className="container">
            <h1>About CNC Infotech – 22 Years of Excellence in Computer Education</h1>
          </div>
        </section>

        <section className="about-content section">
          <div className="container">
            <div className="about-intro">
              <p>
                CNC Infotech Skill Development Private Limited is a trusted name in computer education in Jaipur for over 22 years. We focus on empowering students with practical IT skills, updated training modules, and hands-on learning experience. Our mission is to shape future leaders by providing world-class training in programming, accounting, designing, digital technologies, and software development.
              </p>
            </div>

            <div className="mission-vision-values">
              <div className="mvv-item">
                <h2>Mission</h2>
                <p>Provide affordable, industry-ready IT skill training.</p>
              </div>
              <div className="mvv-item">
                <h2>Vision</h2>
                <p>To be India's leading skill development institute.</p>
              </div>
              <div className="mvv-item">
                <h2>Values</h2>
                <p>Integrity, Innovation, Excellence.</p>
              </div>
            </div>

            <div className="who-we-are">
              <h2>Who We Are</h2>
              <p>
                CNC Infotech is a premier computer training institute dedicated to building skilled IT professionals. Our courses include diploma programs, certificate courses, government-recognized programs, and advanced IT training in programming, designing, and development.
              </p>
            </div>

            <div className="courses-overview">
              <h2>Our Courses Overview</h2>
              <p>
                Our curriculum is designed to deliver real-world practicality. We offer diploma and certificate programs—including DCA (all variants), DFA, RS-CIT, RS-CFA, Tally Executive, Graphic Designing, Digital Marketing, MERN Full Stack, C/C++, Java, Python, SQL, AI & ML, and more—preparing students for high-demand careers in the IT industry.
              </p>
            </div>

            <div className="infrastructure-section">
              <h2>Infrastructure</h2>
              <div className="infrastructure-grid">
                <div className="infra-item">
                  <div className="infra-icon">🏫</div>
                  <h3>Smart Classrooms</h3>
                  <p>Modern classrooms with advanced teaching aids</p>
                </div>
                <div className="infra-item">
                  <div className="infra-icon">💻</div>
                  <h3>Computer Labs</h3>
                  <p>Well-equipped labs with latest software and hardware</p>
                </div>
                <div className="infra-item">
                  <div className="infra-icon">📁</div>
                  <h3>Project-based Learning</h3>
                  <p>Hands-on projects for practical experience</p>
                </div>
                <div className="infra-item">
                  <div className="infra-icon">👨‍🏫</div>
                  <h3>Certified Trainers</h3>
                  <p>Experienced and certified instructors</p>
                </div>
              </div>
            </div>

            <div className="placement-support">
              <h2>Placement Support</h2>
              <div className="placement-features">
                <div className="placement-item">
                  <div className="placement-icon">💼</div>
                  <h3>Dedicated Placement Cell</h3>
                  <p>Specialized team for career guidance</p>
                </div>
                <div className="placement-item">
                  <div className="placement-icon">📝</div>
                  <h3>Resume Building</h3>
                  <p>Professional resume creation assistance</p>
                </div>
                <div className="placement-item">
                  <div className="placement-icon">🎤</div>
                  <h3>Interview Preparation</h3>
                  <p>Mock interviews and preparation sessions</p>
                </div>
                <div className="placement-item">
                  <div className="placement-icon">🤝</div>
                  <h3>Tie-ups with IT Companies</h3>
                  <p>Direct connections with hiring companies</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}

export default About