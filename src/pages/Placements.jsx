import { Helmet } from 'react-helmet-async'
import './Placements.css'

const Placements = () => {
  const successStories = [
    { name: 'Rahul Sharma', role: 'Web Developer', company: 'Tech Solutions Pvt. Ltd.', course: 'MERN Full Stack', photo: '👨‍💻' },
    { name: 'Priya Singh', role: 'Digital Marketing Executive', company: 'Digital Agency Inc.', course: 'Digital Marketing', photo: '👩‍💼' },
    { name: 'Amit Kumar', role: 'Graphic Designer', company: 'Creative Studio', course: 'Graphic Designing', photo: '👨‍🎨' },
    { name: 'Sneha Patel', role: 'Software Developer', company: 'IT Services Co.', course: 'DCA (Programming)', photo: '👩‍💻' },
    { name: 'Vikash Meena', role: 'Accountant', company: 'Finance Corp.', course: 'DFA (Accounting)', photo: '👨‍💼' },
    { name: 'Anjali Verma', role: 'UI/UX Designer', company: 'Design Hub', course: 'Web Designing', photo: '👩‍🎨' }
  ]

  const companies = [
    'Tech Solutions Pvt. Ltd.',
    'Digital Agency Inc.',
    'Creative Studio',
    'IT Services Co.',
    'Finance Corp.',
    'Design Hub',
    'Software Development Co.',
    'Web Technologies Ltd.'
  ]

  const stats = [
    { number: '85%', label: 'Placement Rate' },
    { number: '200+', label: 'Companies' },
    { number: '1500+', label: 'Placed Students' },
    { number: '4.2LPA', label: 'Average Salary' }
  ]

  return (
    <>
      <Helmet>
        <title>Placements - CNC Infotech | Career Support & Job Opportunities</title>
        <meta name="description" content="CNC Infotech provides placement assistance, CV training, interview preparation, and connects students with top IT companies. View success stories and placement statistics." />
      </Helmet>
      <div className="placements-page">
        <section className="placements-hero">
          <div className="container">
            <h1>Placements</h1>
            <p>Your career is our priority</p>
          </div>
        </section>

        <section className="placements-content section">
          <div className="container">
            <div className="placement-overview">
              <h2>Placement Overview</h2>
              <p>
                CNC Infotech has a dedicated placement cell that works tirelessly to connect our students with the best job opportunities in the IT industry. We provide comprehensive support including CV building, interview preparation, and direct connections with hiring companies.
              </p>
            </div>

            <div className="placement-stats">
              {stats.map((stat, index) => (
                <div key={index} className="stat-card">
                  <div className="stat-number">{stat.number}</div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="placement-services">
              <h2>Our Placement Services</h2>
              <div className="services-grid">
                <div className="service-card">
                  <div className="service-icon">📝</div>
                  <h3>CV & Interview Training</h3>
                  <p>Professional resume building and interview preparation sessions to help you stand out.</p>
                </div>
                <div className="service-card">
                  <div className="service-icon">🤝</div>
                  <h3>Company Tie-Ups</h3>
                  <p>Strong partnerships with leading IT companies for direct placement opportunities.</p>
                </div>
                <div className="service-card">
                  <div className="service-icon">💼</div>
                  <h3>Career Counseling</h3>
                  <p>Personalized guidance to help you choose the right career path in IT.</p>
                </div>
              </div>
            </div>

            <div className="company-tieups">
              <h2>Company Tie-Ups</h2>
              <div className="companies-grid">
                {companies.map((company, index) => (
                  <div key={index} className="company-card">
                    <span className="company-icon">🏢</span>
                    <p>{company}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="success-stories-section">
              <h2>Student Success Stories</h2>
              <div className="stories-grid">
                {successStories.map((story, index) => (
                  <div key={index} className="story-card">
                    <div className="story-photo">
                      <span className="photo-emoji">{story.photo}</span>
                    </div>
                    <h3>{story.name}</h3>
                    <p className="story-role">{story.role}</p>
                    <p className="story-company">{story.company}</p>
                    <p className="story-course">Course: {story.course}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}

export default Placements
