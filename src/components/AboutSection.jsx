import './AboutSection.css'

const AboutSection = () => {
  return (
    <section className="about-section section">
      <div className="container">
        <div className="about-content">
          <div className="about-text">
            <h2 className="section-title">More About Us</h2>
            <h3>CNC is tantamount with INTEGRITY, INNOVATION and EXCELLENCE.</h3>
            <p>
              CNC Network creates IT professionals by training youth and students in multiple segments of Information Technology. Our training aims at understanding, teaching & applying features and functionality of various software's applicable in Designing, Website Design & Development, Accounting & Taxation, Programming, Hardware & Networking etc.
            </p>
            <div className="about-features">
              <div className="feature">
                <div className="feature-icon">✓</div>
                <div>
                  <h4>Easy Online Learning Platform</h4>
                  <p>Access courses from anywhere, anytime</p>
                </div>
              </div>
              <div className="feature">
                <div className="feature-icon">✓</div>
                <div>
                  <h4>98% Course Completion Rates</h4>
                  <p>High success rate with dedicated support</p>
                </div>
              </div>
              <div className="feature">
                <div className="feature-icon">✓</div>
                <div>
                  <h4>Friendly Environments & Teachers</h4>
                  <p>Expert instructors and supportive community</p>
                </div>
              </div>
            </div>
          </div>
          <div className="about-image">
            <div className="image-placeholder">
              <span>CNC Infotech</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutSection
