import { useState } from 'react'
import { Link } from 'react-router-dom'
import { getAllCourses } from '../data/coursesData'
import './PopularCourses.css'

const PopularCourses = () => {
  const [currentIndex, setCurrentIndex] = useState(0)

  // Get popular courses from coursesData
  const allCourses = getAllCourses()
  const courses = [
    allCourses.find(c => c.id === 'dca-versatile'),
    allCourses.find(c => c.id === 'mern-fullstack'),
    allCourses.find(c => c.id === 'digital-marketing'),
    allCourses.find(c => c.id === 'graphic-designing'),
    allCourses.find(c => c.id === 'python'),
    allCourses.find(c => c.id === 'rs-cit')
  ].filter(Boolean)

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
              {getVisibleCourses().map(course => {
                const imageStyle = course.imageUrl 
                  ? {
                      backgroundImage: `url('${course.imageUrl}')`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                      backgroundRepeat: 'no-repeat'
                    }
                  : {
                      background: 'linear-gradient(135deg, var(--primary-color), var(--secondary-color))'
                    }
                
                return (
                  <Link key={course.id} to={`/course/${course.id}`} className="course-card">
                    <div className="course-image" style={imageStyle}>
                      <div className="course-image-overlay"></div>
                    </div>
                    <div className="course-content">
                      <h3>{course.name}</h3>
                      <p className="course-description">{course.description}</p>
                      <span className="btn btn-primary">View Details</span>
                    </div>
                  </Link>
                )
              })}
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