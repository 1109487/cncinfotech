import { Helmet } from 'react-helmet-async'
import './Placements.css'

const CapacityBuilding = () => {
  const jobPositions = [
    {
      id: 1,
      title: 'Backend Developer',
      description: 'We are looking for an experienced Backend Developer to join our team. You will be responsible for server-side web application logic and integration with front-end developers.',
      requirements: [
        'Strong knowledge of Node.js, Python, or Java',
        'Experience with RESTful APIs and microservices',
        'Database design and optimization skills',
        'Understanding of cloud platforms (AWS, Azure, or GCP)',
        'Knowledge of version control systems (Git)',
        'Problem-solving and debugging skills'
      ],
      experience: '2-4 years',
      location: 'Jaipur, Rajasthan',
      icon: '💻'
    },
    {
      id: 2,
      title: 'Digital Marketing Executive',
      description: 'We are seeking a creative and analytical Digital Marketing Executive to develop and implement marketing strategies that increase brand awareness and drive customer engagement.',
      requirements: [
        'Experience in SEO, SEM, and social media marketing',
        'Knowledge of Google Analytics and other analytics tools',
        'Content creation and copywriting skills',
        'Understanding of email marketing campaigns',
        'Experience with paid advertising (Google Ads, Facebook Ads)',
        'Strong analytical and reporting skills'
      ],
      experience: '1-3 years',
      location: 'Jaipur, Rajasthan',
      icon: '📱',
      type: 'Full-time',
      salary: 'Competitive'
    },
    {
      id: 3,
      title: 'Frontend Developer',
      description: 'Join our team as a Frontend Developer to create engaging and responsive user interfaces. You will work closely with designers and backend developers to deliver exceptional web experiences.',
      requirements: [
        'Proficiency in HTML, CSS, and JavaScript',
        'Experience with React.js, Vue.js, or Angular',
        'Understanding of responsive design principles',
        'Knowledge of modern CSS frameworks (Bootstrap, Tailwind)',
        'Experience with version control (Git)',
        'Strong attention to detail and UI/UX awareness'
      ],
      experience: '1-3 years',
      location: 'Jaipur, Rajasthan',
      icon: '🎨',
      type: 'Full-time',
      salary: 'Competitive'
    },
    {
      id: 4,
      title: 'Graphic Designer',
      description: 'We are looking for a talented Graphic Designer to create visually appealing designs for digital and print media. You will work on various projects including branding, marketing materials, and web graphics.',
      requirements: [
        'Proficiency in Adobe Creative Suite (Photoshop, Illustrator, InDesign)',
        'Strong portfolio demonstrating creative skills',
        'Understanding of design principles and typography',
        'Experience with print and digital design',
        'Knowledge of UI/UX design principles',
        'Ability to work on multiple projects simultaneously'
      ],
      experience: '1-3 years',
      location: 'Jaipur, Rajasthan',
      icon: '🖼️',
      type: 'Full-time',
      salary: 'Competitive'
    },
    {
      id: 5,
      title: 'Accountant',
      description: 'We need an experienced Accountant to manage financial records, prepare reports, and ensure compliance with accounting standards. You will handle day-to-day accounting operations and financial analysis.',
      requirements: [
        'Bachelor\'s degree in Accounting or Finance',
        'Proficiency in Tally ERP 9 and MS Excel',
        'Knowledge of GST, TDS, and other tax regulations',
        'Experience with financial reporting and analysis',
        'Strong attention to detail and accuracy',
        'Good communication and organizational skills'
      ],
      experience: '2-4 years',
      location: 'Jaipur, Rajasthan',
      icon: '📊',
      type: 'Full-time',
      salary: 'Competitive'
    },
    {
      id: 6,
      title: 'Computer Operator',
      description: 'We are hiring a Computer Operator to handle data entry, document management, and basic computer operations. You will support daily office operations and maintain digital records.',
      requirements: [
        'Proficiency in MS Office (Word, Excel, PowerPoint)',
        'Fast and accurate typing skills',
        'Basic knowledge of computer hardware and software',
        'Good organizational and time management skills',
        'Attention to detail',
        'Ability to work independently and in a team'
      ],
      experience: '0-2 years',
      location: 'Jaipur, Rajasthan',
      icon: '🖥️',
      type: 'Full-time',
      salary: 'Competitive'
    }
  ]

  const benefits = [
    { icon: '💰', title: 'Competitive Salary', description: 'Attractive compensation packages' },
    { icon: '🏥', title: 'Health Insurance', description: 'Comprehensive health coverage' },
    { icon: '📚', title: 'Skill Development', description: 'Continuous learning opportunities' },
    { icon: '🎯', title: 'Career Growth', description: 'Clear career progression paths' },
    { icon: '⏰', title: 'Work-Life Balance', description: 'Flexible working hours' },
    { icon: '🎉', title: 'Team Culture', description: 'Supportive and collaborative environment' }
  ]

  const processSteps = [
    { step: 1, title: 'Apply Online', description: 'Submit your application through our portal' },
    { step: 2, title: 'Screening', description: 'Our team reviews your application' },
    { step: 3, title: 'Interview', description: 'Technical and HR interview rounds' },
    { step: 4, title: 'Offer', description: 'Receive your job offer letter' }
  ]

  return (
    <>
      <Helmet>
        <title>Capacity Building - CNC Infotech | Job Opportunities & Career Growth</title>
        <meta name="description" content="Explore job opportunities at CNC Infotech. Apply for positions like Backend Developer, Digital Marketing Executive, Frontend Developer, Graphic Designer, Accountant, and Computer Operator." />
      </Helmet>
      <div className="placements-page">
        <section className="placements-hero">
          <div className="container">
            <h1>Capacity Building</h1>
            <p className="hero-subtitle">Join Our Team & Build Your Career</p>
            <p className="hero-description">At CNC Infotech, we're not just offering jobs - we're building careers. Join a team that values innovation, growth, and excellence.</p>
          </div>
        </section>

        <section className="placements-content section">
          <div className="container">
            <div className="placement-overview">
              <div className="overview-header">
                <h2>Why Work With Us?</h2>
                <p className="overview-text">
                  CNC Infotech has been a trusted name in IT education for over 22 years. We believe in empowering our employees just as we empower our students. When you join our team, you become part of a mission to shape the future of IT education in India.
                </p>
              </div>
              
              <div className="stats-highlight">
                <div className="stat-item">
                  <div className="stat-number">22+</div>
                  <div className="stat-label">Years of Excellence</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number">50+</div>
                  <div className="stat-label">Team Members</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number">1500+</div>
                  <div className="stat-label">Students Placed</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number">35+</div>
                  <div className="stat-label">Courses Offered</div>
                </div>
              </div>
            </div>

            <div className="benefits-section">
              <h2>Employee Benefits</h2>
              <div className="benefits-grid">
                {benefits.map((benefit, index) => (
                  <div key={index} className="benefit-card">
                    <div className="benefit-icon">{benefit.icon}</div>
                    <h3>{benefit.title}</h3>
                    <p>{benefit.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="jobs-section">
              <div className="section-header">
                <h2>Open Positions</h2>
                <p>Explore current job openings and find your perfect role</p>
              </div>
              <div className="jobs-grid">
                {jobPositions.map(job => (
                  <div key={job.id} className="job-card">
                    <div className="job-badge">New</div>
                    <div className="job-header">
                      <div className="job-icon-wrapper">
                        <span className="job-icon">{job.icon}</span>
                      </div>
                      <div className="job-title-section">
                        <h3>{job.title}</h3>
                        <div className="job-meta">
                          <span className="meta-item">📍 {job.location}</span>
                          <span className="meta-item">⏱️ {job.experience}</span>
                          <span className="meta-item">💼 {job.type}</span>
                        </div>
                      </div>
                    </div>
                    <div className="job-description">
                      <p>{job.description}</p>
                    </div>
                    <div className="job-requirements">
                      <h4>
                        <span className="requirements-icon">📋</span>
                        Key Requirements
                      </h4>
                      <ul>
                        {job.requirements.map((req, index) => (
                          <li key={index}>
                            <span className="check-mark">✓</span>
                            {req}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="job-footer">
                      <div className="salary-info">
                        <span className="salary-label">Salary:</span>
                        <span className="salary-value">{job.salary}</span>
                      </div>
                      <a href="/contact" className="btn btn-primary apply-btn">
                        Apply Now
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="application-process">
              <h2>Application Process</h2>
              <p className="process-intro">Our hiring process is simple, transparent, and designed to find the best fit for both you and us.</p>
              <div className="process-steps">
                {processSteps.map((step, index) => (
                  <div key={index} className="process-step">
                    <div className="step-number">{step.step}</div>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                    {index < processSteps.length - 1 && <div className="step-connector"></div>}
                  </div>
                ))}
              </div>
            </div>

            <div className="cta-section">
              <h2>Ready to Join Our Team?</h2>
              <p>Don't see a position that matches your skills? We're always looking for talented individuals. Send us your resume!</p>
              <a href="/contact" className="btn btn-primary btn-large">Send Your Resume</a>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}

export default CapacityBuilding

