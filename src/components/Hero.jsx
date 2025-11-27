import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import './Hero.css'

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0)

  const slides = [
    {
      id: 1,
      title: "Welcome to CNC Infotech – Jaipur's Leading Computer Training Institute",
      subtitle: "Providing job-oriented computer education for 22+ years.",
      image: "🏢",
      description: "Institute infrastructure (classrooms, labs)"
    },
    {
      id: 2,
      title: "Welcome to CNC Infotech – Jaipur's Leading Computer Training Institute",
      subtitle: "Providing job-oriented computer education for 22+ years.",
      image: "👨‍🎓",
      description: "Students during practical training"
    },
    {
      id: 3,
      title: "Welcome to CNC Infotech – Jaipur's Leading Computer Training Institute",
      subtitle: "Providing job-oriented computer education for 22+ years.",
      image: "👨‍🏫",
      description: "Trainers conducting live classes"
    }
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [slides.length])

  return (
    <section className="hero">
      <div className="hero-slider">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`hero-slide ${index === currentSlide ? 'active' : ''}`}
          >
            <div className="container">
              <div className="hero-content">
                <div className="hero-image">
                  <div className="hero-image-container">
                    <img 
                      src={`https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=400&fit=crop`} 
                      alt={slide.description}
                      className="hero-slide-image"
                    />
                    <div className="hero-image-overlay">
                      <span className="hero-emoji">{slide.image}</span>
                      <p>{slide.description}</p>
                    </div>
                  </div>
                </div>
                <div className="hero-text">
                  <h1>{slide.title}</h1>
                  <p className="hero-subtitle">{slide.subtitle}</p>
                  <div className="hero-buttons">
                    <Link to="/courses" className="btn btn-primary">Explore Courses</Link>
                    <Link to="/contact" className="btn btn-outline">Enroll Now</Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
        <div className="hero-dots">
          {slides.map((_, index) => (
            <button
              key={index}
              className={`dot ${index === currentSlide ? 'active' : ''}`}
              onClick={() => setCurrentSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Hero