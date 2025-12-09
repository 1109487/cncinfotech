import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import './Header.css'
import { getAllCourses } from '../data/coursesData'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isCoursesOpen, setIsCoursesOpen] = useState(false)
  const [openCategories, setOpenCategories] = useState({})

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const handleClickOutside = (event) => {
      // Only close menu if clicking outside nav and menu toggle
      if (isMenuOpen && !event.target.closest('.nav') && !event.target.closest('.menu-toggle') && !event.target.closest('.menu-overlay')) {
        setIsMenuOpen(false)
      }
      // Only close courses dropdown on desktop when clicking outside
      if (isCoursesOpen && window.innerWidth > 968 && !event.target.closest('.nav-dropdown')) {
        setIsCoursesOpen(false)
      }
    }
    document.addEventListener('click', handleClickOutside)
    return () => document.removeEventListener('click', handleClickOutside)
  }, [isMenuOpen, isCoursesOpen])

  useEffect(() => {
    // Prevent body scroll when menu is open on mobile
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isMenuOpen])

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const toggleCourses = () => {
    setIsCoursesOpen(!isCoursesOpen)
  }

  const toggleCategory = (category) => {
    setOpenCategories(prev => ({
      ...prev,
      [category]: !prev[category]
    }))
  }

  // Organize courses by category
  const allCourses = getAllCourses()
  const coursesByCategory = {
    'Diploma Courses': allCourses.filter(c => c.category === 'Diploma Courses'),
    'Government Courses': allCourses.filter(c => c.category === 'Government Courses'),
    'Certificate Courses': allCourses.filter(c => c.category === 'Certificate Courses'),
    'Programming Courses': allCourses.filter(c => c.category === 'Programming Courses'),
    'Online Courses': [
      { id: 'java-online', name: 'JAVA', slug: 'java' },
      { id: 'php-online', name: 'PHP', slug: 'php' },
      { id: 'chatgpt-online', name: 'ChatGPT', slug: 'chatgpt' },
      { id: 'ms-office-online', name: 'MS Office', slug: 'ms-office' }
    ]
  }

  return (
    <>
      {isMenuOpen && (
        <div 
          className="menu-overlay" 
          onClick={() => setIsMenuOpen(false)}
          aria-hidden="true"
        ></div>
      )}
      <header className={`header ${isScrolled ? 'scrolled' : ''} ${isMenuOpen ? 'menu-open' : ''}`}>
        <div className="container">
          <div className="header-content">
            <Link to="/" className="logo" onClick={() => setIsMenuOpen(false)}>
              <img src="/logo.jpg" alt="CNC Infotech Logo" />
            </Link>

            {/* Desktop Navigation */}
            <nav className="nav desktop-nav">
              <Link to="/">Home</Link>
              <Link to="/network">Network</Link>
              
              <div className="nav-dropdown">
                <span className="dropdown-trigger">
                  Courses
                  <span className="arrow">▼</span>
                </span>
                <div className="dropdown-menu">
                    {Object.entries(coursesByCategory).map(([category, courses]) => (
                      <div key={category} className="dropdown-section">
                        <Link 
                          to="/courses" 
                          onClick={() => {
                            setIsCoursesOpen(false)
                          }}
                          className="category-heading"
                        >
                          <h4>{category}</h4>
                        </Link>
                        {courses.map(course => {
                          if (category === 'Online Courses') {
                            return (
                              <a
                                key={course.id || course.slug}
                                href="https://gfoglobal.com/"
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => setIsCoursesOpen(false)}
                              >
                                {course.name}
                              </a>
                            )
                          }
                          const courseSlug = course.id || course.slug
                          return (
                            <Link
                              key={course.id || course.slug}
                              to={courseSlug ? `/course/${courseSlug}` : `/courses`}
                              onClick={() => setIsCoursesOpen(false)}
                            >
                              {course.name}
                            </Link>
                          )
                        })}
                      </div>
                    ))}
                  </div>
              </div>

              <Link to="/capacity-building">Capacity Building</Link>
              <Link to="/gallery">Gallery</Link>
              <Link to="/student-corner">Student Corner</Link>
              <a href="https://cncdost.com/newims/student-login.php" target="_blank" rel="noopener noreferrer" className="login-link">Student Login</a>
              <Link to="#" className="login-link">ITGK Login</Link>
            </nav>

            {/* Mobile Navigation */}
            <nav className={`nav mobile-nav ${isMenuOpen ? 'open' : ''}`}>
              <div className="mobile-menu-header">
                <Link to="/" className="mobile-logo" onClick={() => setIsMenuOpen(false)}>
                  <img src="/logo.jpg" alt="CNC Infotech Logo" />
                </Link>
                <button className="menu-close" onClick={() => setIsMenuOpen(false)} aria-label="Close menu">
                  ✕
                </button>
              </div>

              <div className="mobile-menu-content">
                <Link to="/" onClick={() => setIsMenuOpen(false)}>Home</Link>
                <Link to="/network" onClick={() => setIsMenuOpen(false)}>Network</Link>
                
                <div className="nav-dropdown-mobile">
                  <div onClick={toggleCourses} className="dropdown-trigger-mobile">
                    <span>Courses</span>
                    <span className={`arrow ${isCoursesOpen ? 'open' : ''}`}>▼</span>
                  </div>
                  {isCoursesOpen && (
                    <div className="dropdown-menu-mobile">
                      {Object.entries(coursesByCategory).map(([category, courses]) => (
                        <div key={category} className="category-item">
                          <div 
                            className="category-header"
                            onClick={() => toggleCategory(category)}
                          >
                            <span className="category-name">{category}</span>
                            <span className={`category-arrow ${openCategories[category] ? 'open' : ''}`}>▼</span>
                          </div>
                          <div className={`category-courses ${openCategories[category] ? 'open' : ''}`}>
                            {courses.map(course => {
                              if (category === 'Online Courses') {
                                return (
                                  <a
                                    key={course.id || course.slug}
                                    href="https://gfoglobal.com/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="course-link"
                                    onClick={() => {
                                      setIsMenuOpen(false)
                                      setIsCoursesOpen(false)
                                    }}
                                  >
                                    {course.name}
                                  </a>
                                )
                              }
                              const courseSlug = course.id || course.slug
                              return (
                                <Link
                                  key={course.id || course.slug}
                                  to={courseSlug ? `/course/${courseSlug}` : `/courses`}
                                  className="course-link"
                                  onClick={() => {
                                    setIsMenuOpen(false)
                                    setIsCoursesOpen(false)
                                  }}
                                >
                                  {course.name}
                                </Link>
                              )
                            })}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <Link to="/capacity-building" onClick={() => setIsMenuOpen(false)}>Capacity Building</Link>
                <Link to="/gallery" onClick={() => setIsMenuOpen(false)}>Gallery</Link>
                <Link to="/student-corner" onClick={() => setIsMenuOpen(false)}>Student Corner</Link>
              </div>
              
              <div className="mobile-login-buttons">
                <a href="https://cncdost.com/newims/student-login.php" target="_blank" rel="noopener noreferrer" onClick={() => setIsMenuOpen(false)} className="login-link">Student Login</a>
                <Link to="#" onClick={() => setIsMenuOpen(false)} className="login-link">ITGK Login</Link>
              </div>
            </nav>

          <button className="menu-toggle" onClick={toggleMenu}>
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </header>
    </>
  )
}

export default Header