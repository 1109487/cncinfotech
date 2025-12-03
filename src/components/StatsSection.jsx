import { useEffect, useState, useRef } from 'react'
import './StatsSection.css'

const stats = [
  { number: 22, suffix: '+', label: 'Years of Excellence', icon: '⭐', color: '#fbbf24' },
  { number: 250, suffix: '+', label: 'Finished Webinars', icon: '📺', color: '#3b82f6' },
  { number: 689, suffix: '', label: 'Video Courses', icon: '🎥', color: '#10b981' },
  { number: 656, suffix: '', label: 'Online Sessions', icon: '💻', color: '#8b5cf6' },
  { number: 35, suffix: '+', label: 'Courses Available', icon: '📚', color: '#ef4444' },
  { number: 1500, suffix: '+', label: 'Placed Students', icon: '👥', color: '#06b6d4' }
]

const StatsSection = () => {
  const [counters, setCounters] = useState(stats.map(() => 0))
  const [hasAnimated, setHasAnimated] = useState(false)
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true)
            stats.forEach((stat, index) => {
              const duration = 2000
              const steps = 60
              const increment = stat.number / steps
              let current = 0
              const timer = setInterval(() => {
                current += increment
                if (current >= stat.number) {
                  setCounters((prev) => {
                    const newCounters = [...prev]
                    newCounters[index] = stat.number
                    return newCounters
                  })
                  clearInterval(timer)
                } else {
                  setCounters((prev) => {
                    const newCounters = [...prev]
                    newCounters[index] = Math.floor(current)
                    return newCounters
                  })
                }
              }, duration / steps)
            })
          }
        })
      },
      { threshold: 0.3 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current)
      }
    }
  }, [hasAnimated])

  return (
    <section className="stats-section" ref={sectionRef}>
      <div className="stats-background"></div>
      <div className="container">
        <div className="stats-header">
          <h2 className="stats-title">Our Journey of Excellence</h2>
          <p className="stats-subtitle">Building careers and shaping futures since 2002</p>
        </div>
        <div className="stats-grid">
          {stats.map((stat, index) => (
            <div key={index} className="stat-item">
              <div className="stat-icon-wrapper" style={{ '--icon-color': stat.color }}>
                <span className="stat-icon">{stat.icon}</span>
              </div>
              <div className="stat-number-wrapper">
                <span className="stat-number">{counters[index] || 0}</span>
                <span className="stat-suffix">{stat.suffix}</span>
              </div>
              <div className="stat-label">{stat.label}</div>
              <div className="stat-underline"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default StatsSection
