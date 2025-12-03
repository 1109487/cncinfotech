import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import './Hero.css'

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0)

  const slides = [
    {
      id: 1,
      image: '/slider1.jpg',
      title: "Welcome to CNC Infotech – Jaipur's Leading Computer Training Institute",
      description: "Providing job-oriented computer education for 22+ years."
    },
    {
      id: 2,
      image: '/slider2.jpg',
      title: "Welcome to CNC Infotech – Jaipur's Leading Computer Training Institute",
      description: "Providing job-oriented computer education for 22+ years."
    },
    {
      id: 3,
      image: '/slider3.jpg',
      title: "Welcome to CNC Infotech – Jaipur's Leading Computer Training Institute",
      description: "Providing job-oriented computer education for 22+ years."
    }
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [slides.length])

  const goToSlide = (index) => {
    setCurrentSlide(index)
  }

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  return (
    <section className="hero">
      <div className="hero-slider">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`hero-slide ${index === currentSlide ? 'active' : ''}`}
            style={{
              backgroundImage: `url('${slide.image}')`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat'
            }}
          >
            <div className="hero-overlay"></div>
            <div className="hero-content">
              <h1 className="hero-title">{slide.title}</h1>
              <p className="hero-description">{slide.description}</p>
              <Link to="/courses" className="btn btn-primary hero-btn">Explore Courses</Link>
            </div>
          </div>
        ))}
        <button className="hero-nav-btn prev" onClick={prevSlide} aria-label="Previous slide">
          ‹
        </button>
        <button className="hero-nav-btn next" onClick={nextSlide} aria-label="Next slide">
          ›
        </button>
        <div className="hero-dots">
          {slides.map((_, index) => (
            <button
              key={index}
              className={`dot ${index === currentSlide ? 'active' : ''}`}
              onClick={() => goToSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Hero