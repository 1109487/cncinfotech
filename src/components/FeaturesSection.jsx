import './FeaturesSection.css'

const FeaturesSection = () => {
  const features = [
    {
      icon: '🎓',
      title: 'Expert Trainers',
      description: 'Learn from industry experts with years of practical experience'
    },
    {
      icon: '💼',
      title: 'Job Placement',
      description: 'Dedicated placement cell with 85% placement rate'
    },
    {
      icon: '🏆',
      title: 'Certified Courses',
      description: 'Government and industry recognized certificates'
    },
    {
      icon: '💻',
      title: 'Modern Labs',
      description: 'Well-equipped labs with latest software and hardware'
    },
    {
      icon: '📱',
      title: 'Online Learning',
      description: 'Access courses online with recorded videos and live classes'
    },
    {
      icon: '🤝',
      title: 'Lifetime Support',
      description: 'Get support even after course completion'
    }
  ]

  return (
    <section className="features-section section">
      <div className="container">
        <h2 className="section-title">Why Students Choose Us</h2>
        <p className="section-subtitle">
          We provide the best learning experience with modern facilities and expert guidance
        </p>
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon-wrapper">
                <span className="feature-icon">{feature.icon}</span>
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FeaturesSection
