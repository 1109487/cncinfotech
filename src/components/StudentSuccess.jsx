import { useState } from 'react'
import './StudentSuccess.css'

const StudentSuccess = () => {
  const [currentIndex, setCurrentIndex] = useState(0)

  const successStories = [
    {
      id: 1,
      name: 'Rahul Sharma',
      role: 'Web Developer',
      company: 'Tech Solutions Pvt. Ltd.',
      photo: '/p1.png',
      course: 'MERN Full Stack'
    },
    {
      id: 2,
      name: 'Priya Singh',
      role: 'Digital Marketing Executive',
      company: 'Digital Agency Inc.',
      photo: '/p2.png',
      course: 'Digital Marketing'
    },
    {
      id: 3,
      name: 'Amit Kumar',
      role: 'Graphic Designer',
      company: 'Creative Studio',
      photo: '/p3.png',
      course: 'Graphic Designing'
    },
    {
      id: 4,
      name: 'Sneha Patel',
      role: 'Software Developer',
      company: 'IT Services Co.',
      photo: '/p4.png',
      course: 'DCA (Programming)'
    },
    {
      id: 5,
      name: 'Vikash Meena',
      role: 'Accountant',
      company: 'Finance Corp.',
      photo: '/p5.png',
      course: 'DFA (Accounting)'
    },
    {
      id: 6,
      name: 'Anjali Verma',
      role: 'UI/UX Designer',
      company: 'Design Hub',
      photo: '/p6.png',
      course: 'Web Designing'
    }
  ]

  const itemsPerSlide = 3
  const totalSlides = Math.ceil(successStories.length / itemsPerSlide)

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % totalSlides)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides)
  }

  const getVisibleStories = () => {
    const start = currentIndex * itemsPerSlide
    return successStories.slice(start, start + itemsPerSlide)
  }

  return (
    <section className="student-success section">
      <div className="container">
        <h2 className="section-title">Student Success Stories</h2>
        <p className="section-subtitle">
          Our students are working in top companies across India
        </p>
        <div className="success-slider-wrapper">
          <button className="slider-btn prev" onClick={prevSlide} aria-label="Previous stories">
            ‹
          </button>
          <div className="success-slider">
            <div className="success-grid">
              {getVisibleStories().map(story => (
                <div key={story.id} className="success-card">
                  <div className="success-photo">
                    <img src={story.photo} alt={story.name} className="student-image" />
                  </div>
                  <div className="success-content">
                    <h3>{story.name}</h3>
                    <p className="success-role">{story.role}</p>
                    <p className="success-company">{story.company}</p>
                    <p className="success-course">Course: {story.course}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <button className="slider-btn next" onClick={nextSlide} aria-label="Next stories">
            ›
          </button>
        </div>
        <div className="slider-dots">
          {Array.from({ length: totalSlides }).map((_, index) => (
            <button
              key={index}
              className={`dot ${index === currentIndex ? 'active' : ''}`}
              onClick={() => setCurrentIndex(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default StudentSuccess
