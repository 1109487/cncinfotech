import { useState } from 'react'
import { Link } from 'react-router-dom'
import './PopularCourses.css'

const PopularCourses = () => {
  const [currentIndex, setCurrentIndex] = useState(0)

  const courses = [
    {
      id: 1,
      name: 'DCA (Versatile)',
      description: 'Comprehensive computer application course covering all aspects of IT and software.',
      duration: '6 Months',
      image: '💻'
    },
    {
      id: 2,
      name: 'MERN Full Stack',
      description: 'Master MongoDB, Express, React, and Node.js for complete web development.',
      duration: '4 Months',
      image: '🌐'
    },
    {
      id: 3,
      name: 'Digital Marketing',
      description: 'Learn SEO, SEM, social media marketing, and digital advertising strategies.',
      duration: '3 Months',
      image: '📱'
    },
    {
      id: 4,
      name: 'Graphic Designing',
      description: 'Adobe Photoshop, Illustrator, CorelDRAW for professional design work.',
      duration: '3 Months',
      image: '🎨'
    },
    {
      id: 5,
      name: 'Python Programming',
      description: 'Learn Python from basics to advanced for data science and web development.',
      duration: '3 Months',
      image: '🐍'
    },
    {
      id: 6,
      name: 'RS-CIT',
      description: 'Rajasthan State Certificate in Information Technology - Government recognized.',
      duration: '2 Months',
      image: '🏛️'
    }
  ]

  const coursesPerSlide = 3
  const totalSlides = Math.ceil(courses.length / coursesPerSlide)

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % totalSlides)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides)
  }

  const getVisibleCourses = () => {
    const start = currentIndex * coursesPerSlide
    return courses.slice(start, start + coursesPerSlide)
  }

  return (
    <section className="popular-courses section">
      <div className="container">
        <h2 className="section-title">Popular Courses</h2>
        <div className="courses-slider-wrapper">
          <button className="slider-btn prev" onClick={prevSlide} aria-label="Previous courses">
            ‹
          </button>
          <div className="courses-slider">
            <div className="courses-grid">
              {getVisibleCourses().map(course => (
                <div key={course.id} className="course-card">
                  <div className="course-image">
                    <span className="course-emoji">{course.image}</span>
                  </div>
                  <div className="course-content">
                    <h3>{course.name}</h3>
                    <p>{course.description}</p>
                    <div className="course-duration">
                      <span>⏱️ {course.duration}</span>
                    </div>
                    <Link to="/courses" className="btn btn-primary">
                      View Details
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <button className="slider-btn next" onClick={nextSlide} aria-label="Next courses">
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

export default PopularCourses