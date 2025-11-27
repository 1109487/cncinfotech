import { Link } from 'react-router-dom'
import './CourseCategories.css'

const CourseCategories = () => {
  const categories = [
    {
      id: 1,
      title: 'Diploma Courses',
      icon: '🎓',
      courses: [
        'DCA (Versatile)',
        'DCA (Professional)',
        'DCA (Designer)',
        'DCA (Finance)'
      ]
    },
    {
      id: 2,
      title: 'Government Courses',
      icon: '🏛️',
      courses: [
        'RS-CIT',
        'RS-CFA',
        'RCAE',
        'RCGD'
      ]
    },
    {
      id: 3,
      title: 'Certificate Courses',
      icon: '📜',
      courses: [
        'Graphic Designing',
        'Digital Marketing',
        'Web Development',
        'MERN Full Stack'
      ]
    },
    {
      id: 4,
      title: 'Programming & Coding Courses',
      icon: '💻',
      courses: [
        'C/C++ Language',
        'Java Language',
        'Python Language',
        'React.js'
      ]
    }
  ]

  return (
    <section className="course-categories section">
      <div className="container">
        <h2 className="section-title">Our Course Categories</h2>
        <div className="categories-grid">
          {categories.map(category => (
            <div key={category.id} className="category-card">
              <div className="category-icon">{category.icon}</div>
              <h3>{category.title}</h3>
              <ul className="category-courses">
                {category.courses.map((course, idx) => (
                  <li key={idx}>{course}</li>
                ))}
              </ul>
              <Link to="/courses" className="btn btn-outline">
                View All
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CourseCategories