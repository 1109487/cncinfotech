import './StatsSection.css'

const StatsSection = () => {
  const stats = [
    { number: '22+', label: 'Years of Excellence', icon: '⭐' },
    { number: '250+', label: 'Finished Webinars', icon: '📺' },
    { number: '689', label: 'Video Courses', icon: '🎥' },
    { number: '656', label: 'Online Sessions', icon: '💻' },
    { number: '35+', label: 'Courses Available', icon: '📚' },
    { number: '1500+', label: 'Placed Students', icon: '👥' }
  ]

  return (
    <section className="stats-section">
      <div className="container">
        <div className="stats-grid">
          {stats.map((stat, index) => (
            <div key={index} className="stat-item">
              <div className="stat-icon">{stat.icon}</div>
              <div className="stat-number">{stat.number}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default StatsSection
