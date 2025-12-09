import { Link } from 'react-router-dom'
import './Footer.css'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>CNC Infotech</h3>
            <p>
              CNC Infotech Skill Development Private Limited is a foundation standing strong since 22 years in the business, focusing into software development and IT educational enterprise that firmly believes in empowering young minds with skills and enlightening them with knowledge to be the future leaders.
            </p>
            <div className="social-links">
              <a href="https://www.facebook.com/cncinfotech1/" aria-label="Facebook" target="_blank" rel="noopener noreferrer">📘</a>
              <a href="https://www.instagram.com/cnc_infotech/" aria-label="Instagram" target="_blank" rel="noopener noreferrer">📷</a>
              <a href="https://www.linkedin.com/company/cnc-infotech0/?viewAsMember=true" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">💼</a>
              <a href="https://www.youtube.com/@CNCInfotech/videos" aria-label="YouTube" target="_blank" rel="noopener noreferrer">▶️</a>
            </div>
          </div>

          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/courses">Courses</Link></li>
              <li><Link to="/network">Network</Link></li>
              <li><Link to="/capacity-building">Capacity Building</Link></li>
              <li><Link to="/gallery">Gallery</Link></li>
              <li><Link to="/student-corner">Student Corner</Link></li>
              <li><Link to="/support">Support</Link></li>
              <li><Link to="/our-partners">Our Partners</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Our Courses</h4>
            <ul>
              <li><Link to="/courses#diploma">Diploma Courses</Link></li>
              <li><Link to="/courses#government">Government Courses</Link></li>
              <li><Link to="/courses#certificate">Certificate Courses</Link></li>
              <li><Link to="/courses#programming">Programming Courses</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Get in touch!</h4>
            <ul className="contact-info">
              <li>
                <strong>Address:</strong><br />
                3/322 Near Sabji Mandi, Sector 3<br />
                Malviya Nagar, Jaipur 302017
              </li>
              <li>
                <strong>Email:</strong><br />
                <a href="mailto:cncdost@gmail.com">cncdost@gmail.com</a>
              </li>
              <li>
                <strong>Phone:</strong><br />
                <a href="tel:+919649900725">+91-9649900725</a>
              </li>
              <li>
                <strong>WhatsApp:</strong><br />
                <a href="https://wa.me/919649900725" target="_blank" rel="noopener noreferrer">+91-9649900725</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2025 CNC Infotech All Rights Reserved.</p>
          <div className="footer-links">
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms & Condition</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer