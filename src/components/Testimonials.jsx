import { useState } from 'react'
import './Testimonials.css'

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0)

  const testimonials = [
    {
      id: 1,
      name: 'Rajesh Kumar',
      rating: 5,
      text: 'CNC Infotech provided excellent training in MERN stack. The practical approach and expert trainers helped me land a job as a web developer. Highly recommended!',
      source: 'Google Review'
    },
    {
      id: 2,
      name: 'Meera Sharma',
      rating: 5,
      text: 'I completed Digital Marketing course from CNC Infotech. The course content was up-to-date and the placement assistance was great. Got placed within 2 months.',
      source: 'Google Review'
    },
    {
      id: 3,
      name: 'Ankit Verma',
      rating: 5,
      text: 'Best institute for computer courses in Jaipur. The trainers are experienced and the labs are well-equipped. The DCA course helped me start my IT career.',
      source: 'Student Feedback'
    },
    {
      id: 4,
      name: 'Kavita Singh',
      rating: 5,
      text: 'Excellent training in Graphic Designing. Learned Photoshop, Illustrator, and CorelDRAW. Now working as a freelance designer. Thank you CNC Infotech!',
      source: 'Google Review'
    }
  ]

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section className="testimonials section">
      <div className="container">
        <h2 className="section-title">What Our Students Say</h2>
        <p className="section-subtitle">
          Google reviews & student feedback
        </p>
        <div className="testimonials-slider-wrapper">
          <button className="slider-btn prev" onClick={prevTestimonial} aria-label="Previous testimonial">
            ‹
          </button>
          <div className="testimonial-card">
            <div className="testimonial-rating">
              {Array.from({ length: testimonials[currentIndex].rating }).map((_, i) => (
                <span key={i}>⭐</span>
              ))}
            </div>
            <p className="testimonial-text">"{testimonials[currentIndex].text}"</p>
            <div className="testimonial-author">
              <div className="author-info">
                <h4>{testimonials[currentIndex].name}</h4>
                <p>{testimonials[currentIndex].source}</p>
              </div>
            </div>
          </div>
          <button className="slider-btn next" onClick={nextTestimonial} aria-label="Next testimonial">
            ›
          </button>
        </div>
        <div className="testimonial-dots">
          {testimonials.map((_, index) => (
            <button
              key={index}
              className={`dot ${index === currentIndex ? 'active' : ''}`}
              onClick={() => setCurrentIndex(index)}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials