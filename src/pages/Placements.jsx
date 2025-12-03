import { Helmet } from 'react-helmet-async'
import './Placements.css'

const Placements = () => {
  const placementStats = [
    { number: '1500+', label: 'Students Placed', icon: '👥', color: '#2563eb' },
    { number: '85%', label: 'Placement Rate', icon: '📈', color: '#10b981' },
    { number: '200+', label: 'Partner Companies', icon: '🏢', color: '#f59e0b' },
    { number: '22+', label: 'Years of Excellence', icon: '⭐', color: '#8b5cf6' }
  ]

  const companies = [
    { name: 'TCS', logo: '🏢', sector: 'IT Services' },
    { name: 'Infosys', logo: '💼', sector: 'IT Services' },
    { name: 'Wipro', logo: '🌐', sector: 'IT Services' },
    { name: 'HCL Technologies', logo: '💻', sector: 'IT Services' },
    { name: 'Tech Mahindra', logo: '🔧', sector: 'IT Services' },
    { name: 'Accenture', logo: '🎯', sector: 'Consulting' },
    { name: 'IBM', logo: '💡', sector: 'Technology' },
    { name: 'Capgemini', logo: '🌍', sector: 'IT Services' },
    { name: 'Cognizant', logo: '🚀', sector: 'IT Services' },
    { name: 'Deloitte', logo: '📊', sector: 'Consulting' },
    { name: 'EY', logo: '📈', sector: 'Consulting' },
    { name: 'PwC', logo: '💼', sector: 'Consulting' },
    { name: 'Amazon', logo: '📦', sector: 'E-commerce' },
    { name: 'Flipkart', logo: '🛒', sector: 'E-commerce' },
    { name: 'Paytm', logo: '💳', sector: 'Fintech' },
    { name: 'Zomato', logo: '🍔', sector: 'Food Tech' },
    { name: 'Swiggy', logo: '🚚', sector: 'Food Tech' },
    { name: 'Byju\'s', logo: '📚', sector: 'EdTech' },
    { name: 'OYO', logo: '🏨', sector: 'Hospitality' },
    { name: 'MakeMyTrip', logo: '✈️', sector: 'Travel' }
  ]

  const successStories = [
    {
      id: 1,
      name: 'Rahul Sharma',
      role: 'Web Developer',
      company: 'Tech Solutions Pvt. Ltd.',
      photo: '/p1.png',
      course: 'MERN Full Stack',
      salary: '₹4.5 LPA',
      year: '2023'
    },
    {
      id: 2,
      name: 'Priya Singh',
      role: 'Digital Marketing Executive',
      company: 'Digital Agency Inc.',
      photo: '/p2.png',
      course: 'Digital Marketing',
      salary: '₹3.8 LPA',
      year: '2023'
    },
    {
      id: 3,
      name: 'Amit Kumar',
      role: 'Graphic Designer',
      company: 'Creative Studio',
      photo: '/p3.png',
      course: 'Graphic Designing',
      salary: '₹3.2 LPA',
      year: '2023'
    },
    {
      id: 4,
      name: 'Sneha Patel',
      role: 'Software Developer',
      company: 'IT Services Co.',
      photo: '/p4.png',
      course: 'DCA (Programming)',
      salary: '₹4.2 LPA',
      year: '2022'
    },
    {
      id: 5,
      name: 'Vikash Meena',
      role: 'Accountant',
      company: 'Finance Corp.',
      photo: '/p5.png',
      course: 'DFA (Accounting)',
      salary: '₹3.5 LPA',
      year: '2023'
    },
    {
      id: 6,
      name: 'Anjali Verma',
      role: 'UI/UX Designer',
      company: 'Design Hub',
      photo: '/p6.png',
      course: 'Web Designing',
      salary: '₹4.0 LPA',
      year: '2023'
    }
  ]

  const placementProcess = [
    { step: 1, title: 'Skill Assessment', description: 'We evaluate your skills and identify areas for improvement' },
    { step: 2, title: 'Training & Preparation', description: 'Personalized training to match industry requirements' },
    { step: 3, title: 'Resume Building', description: 'Professional resume creation and portfolio development' },
    { step: 4, title: 'Interview Preparation', description: 'Mock interviews and soft skills training' },
    { step: 5, title: 'Company Placement', description: 'Direct placement opportunities with partner companies' }
  ]

  const services = [
    { icon: '🎯', title: 'Career Counseling', description: 'Expert guidance to choose the right career path' },
    { icon: '📝', title: 'Resume Building', description: 'Professional resume and portfolio development' },
    { icon: '💼', title: 'Interview Training', description: 'Mock interviews and communication skills' },
    { icon: '🤝', title: 'Company Tie-ups', description: 'Direct placement with 200+ partner companies' },
    { icon: '📊', title: 'Skill Assessment', description: 'Regular assessments to track your progress' },
    { icon: '🎓', title: 'Industry Exposure', description: 'Workshops and seminars with industry experts' }
  ]

  return (
    <>
      <Helmet>
        <title>Placements - CNC Infotech | Student Placements & Career Opportunities</title>
        <meta name="description" content="CNC Infotech has placed 1500+ students in top companies. Explore our placement services, partner companies, and success stories. Get placed in your dream company!" />
      </Helmet>
      <div className="placements-page">
        <section className="placements-hero">
          <div className="container">
            <h1>Student Placements</h1>
            <p className="hero-subtitle">Your Career, Our Commitment</p>
            <p className="hero-description">
              At CNC Infotech, we don't just train you - we place you. With 22+ years of excellence, we have successfully placed 1500+ students in top companies across India. Our dedicated placement cell ensures every student gets the right opportunity.
            </p>
          </div>
        </section>

        <section className="placements-content section">
          <div className="container">
            <div className="placement-overview">
              <div className="overview-header">
                <h2>Why Choose Our Placement Services?</h2>
                <p className="overview-text">
                  CNC Infotech has a proven track record of placing students in leading companies. Our comprehensive placement program includes skill development, resume building, interview preparation, and direct company placements. We maintain strong relationships with 200+ companies across various sectors.
                </p>
              </div>
              
              <div className="stats-highlight">
                {placementStats.map((stat, index) => (
                  <div key={index} className="stat-item">
                    <div className="stat-icon-wrapper" style={{ '--stat-color': stat.color }}>
                      <span className="stat-icon">{stat.icon}</span>
                    </div>
                    <div className="stat-number">{stat.number}</div>
                    <div className="stat-label">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="services-section">
              <h2>Our Placement Services</h2>
              <p className="section-subtitle">Comprehensive support to help you land your dream job</p>
              <div className="services-grid">
                {services.map((service, index) => (
                  <div key={index} className="service-card">
                    <div className="service-icon">{service.icon}</div>
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="companies-section">
              <h2>Our Partner Companies</h2>
              <p className="section-subtitle">We have placed students in leading companies across various sectors</p>
              <div className="companies-grid">
                {companies.map((company, index) => (
                  <div key={index} className="company-card">
                    <div className="company-logo">{company.logo}</div>
                    <h3>{company.name}</h3>
                    <p className="company-sector">{company.sector}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="success-stories-section">
              <h2>Success Stories</h2>
              <p className="section-subtitle">Our students are working in top companies across India</p>
              <div className="stories-grid">
                {successStories.map(story => (
                  <div key={story.id} className="story-card">
                    <div className="story-photo">
                      <img src={story.photo} alt={story.name} className="student-image" />
                    </div>
                    <div className="story-content">
                      <h3>{story.name}</h3>
                      <p className="story-role">{story.role}</p>
                      <p className="story-company">{story.company}</p>
                      <div className="story-details">
                        <span className="story-course">📚 {story.course}</span>
                        <span className="story-salary">💰 {story.salary}</span>
                        <span className="story-year">📅 {story.year}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="placement-process-section">
              <h2>Our Placement Process</h2>
              <p className="section-subtitle">A step-by-step approach to ensure your success</p>
              <div className="process-steps">
                {placementProcess.map((step, index) => (
                  <div key={index} className="process-step">
                    <div className="step-number">{step.step}</div>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                    {index < placementProcess.length - 1 && <div className="step-connector"></div>}
                  </div>
                ))}
              </div>
            </div>

            <div className="cta-section">
              <h2>Ready to Start Your Career Journey?</h2>
              <p>Join thousands of successful students who have built their careers with CNC Infotech. Enroll in our courses and get guaranteed placement assistance!</p>
              <div className="cta-buttons">
                <a href="/courses" className="btn btn-primary btn-large">Explore Courses</a>
                <a href="/contact" className="btn btn-outline btn-large">Contact Us</a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}

export default Placements
