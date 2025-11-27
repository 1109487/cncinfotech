import { Link } from 'react-router-dom'
import './QuickLinksSection.css'

const QuickLinksSection = () => {
  const quickLinks = [
    { icon: '📚', title: 'All Courses', link: '/courses', description: 'Browse all courses' },
    { icon: '🎓', title: 'Student Corner', link: '/student-corner', description: 'Study materials & resources' },
    { icon: '💼', title: 'Placements', link: '/placements', description: 'Career opportunities' },
    { icon: '🌐', title: 'Online Courses', link: '/online-courses', description: 'Learn from anywhere' },
    { icon: '📝', title: 'Free Exam', link: '/free-online-exam', description: 'Practice tests' },
    { icon: '📞', title: 'Contact Us', link: '/contact', description: 'Get in touch' }
  ]

  return (
    <section className="quick-links-section section">
      <div className="container">
        <h2 className="section-title">Quick Links</h2>
        <p className="section-subtitle">
          Easy access to important sections of our website
        </p>
        <div className="quick-links-grid">
          {quickLinks.map((link, index) => (
            <Link key={index} to={link.link} className="quick-link-card">
              <div className="quick-link-icon">{link.icon}</div>
              <h3>{link.title}</h3>
              <p>{link.description}</p>
              <span className="arrow">→</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export default QuickLinksSection
