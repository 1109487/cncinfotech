import './WhyChoose.css'

const WhyChoose = () => {
  const highlights = [
    {
      id: 1,
      icon: '⭐',
      title: '22+ Years of Excellence',
      description: 'Trusted name in IT education since 2002'
    },
    {
      id: 2,
      icon: '🖥️',
      title: '100% Practical Training',
      description: 'Hands-on learning with real-world projects'
    },
    {
      id: 3,
      icon: '💼',
      title: 'Job Placement Assistance',
      description: 'Dedicated placement cell for career support'
    },
    {
      id: 4,
      icon: '🏆',
      title: 'Govt. & Industry-Recognized Certificates',
      description: 'Valid certificates accepted by employers'
    }
  ]

  return (
    <section className="why-choose section">
      <div className="container">
        <h2 className="section-title">Why Choose CNC Infotech?</h2>
        <div className="highlights-grid">
          {highlights.map(highlight => (
            <div key={highlight.id} className="highlight-card">
              <div className="highlight-icon">{highlight.icon}</div>
              <h3>{highlight.title}</h3>
              <p>{highlight.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default WhyChoose
