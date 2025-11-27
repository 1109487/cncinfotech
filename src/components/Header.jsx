import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import './Header.css'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isMenuOpen && !event.target.closest('.nav') && !event.target.closest('.menu-toggle')) {
        setIsMenuOpen(false)
      }
    }
    document.addEventListener('click', handleClickOutside)
    return () => document.removeEventListener('click', handleClickOutside)
  }, [isMenuOpen])

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <div className="header-content">
          <Link to="/" className="logo">
            <img src="/logo.jpg" alt="CNC Infotech Logo" />
          </Link>

          <nav className={`nav ${isMenuOpen ? 'open' : ''}`}>
            <Link to="/courses" onClick={() => setIsMenuOpen(false)}>Courses</Link>
            <Link to="/student-corner" onClick={() => setIsMenuOpen(false)}>Student Corner</Link>
            <Link to="/support" onClick={() => setIsMenuOpen(false)}>Support</Link>
            <Link to="/our-partners" onClick={() => setIsMenuOpen(false)}>Our Partners</Link>
            <Link to="/placements" onClick={() => setIsMenuOpen(false)}>Placements</Link>
            <Link to="/online-courses" onClick={() => setIsMenuOpen(false)}>Online Courses</Link>
            <Link to="/free-online-exam" onClick={() => setIsMenuOpen(false)}>Free Online Exam</Link>
          </nav>

          <button className="menu-toggle" onClick={toggleMenu}>
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header