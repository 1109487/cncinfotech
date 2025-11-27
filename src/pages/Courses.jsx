import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import './Courses.css'

const Courses = () => {
  const allCourses = {
    diploma: [
      { id: 1, name: 'DCA (Versatile)', slug: 'dca-versatile', description: 'Comprehensive computer application course covering all aspects of IT', image: '💻' },
      { id: 2, name: 'DCA (Professional)', slug: 'dca-professional', description: 'Professional level computer application training', image: '👔' },
      { id: 3, name: 'DCA (Designer)', slug: 'dca-designer', description: 'Specialized course in graphic and web design', image: '🎨' },
      { id: 4, name: 'DCA (Finance)', slug: 'dca-finance', description: 'Financial accounting and management course', image: '💰' },
      { id: 5, name: 'DCA (Programming)', slug: 'dca-programming', description: 'Complete programming and software development course', image: '💻' },
      { id: 6, name: 'DFA (Accounting)', slug: 'dfa-accounting', description: 'Diploma in Financial Accounting', image: '📊' }
    ],
    government: [
      { id: 1, name: 'RS-CIT', slug: 'rs-cit', description: 'Rajasthan State Certificate in Information Technology', image: '🏛️' },
      { id: 2, name: 'RS-CFA', slug: 'rs-cfa', description: 'Rajasthan State Certificate in Financial Accounting', image: '📋' },
      { id: 3, name: 'RCAE', slug: 'rcae', description: 'Rajasthan Certificate in Advanced Excel', image: '📈' },
      { id: 4, name: 'RCGD', slug: 'rcgd', description: 'Rajasthan Certificate in Graphic Designing', image: '🎨' },
      { id: 5, name: 'RCDM', slug: 'rcdm', description: 'Rajasthan Certificate in Digital Marketing', image: '📱' },
      { id: 6, name: 'Tally Executive', slug: 'tally-executive', description: 'Expert level Tally ERP 9 course', image: '💼' }
    ],
    certificate: [
      { id: 1, name: 'Advance Basic Computer Course', slug: 'advance-basic', description: 'Advanced computer fundamentals and applications', image: '🖥️' },
      { id: 2, name: 'Basic Computer Course', slug: 'basic-computer', description: 'Foundation course for computer literacy', image: '💻' },
      { id: 3, name: 'Advanced Excel', slug: 'advanced-excel', description: 'Master Excel for data analysis and reporting', image: '📊' },
      { id: 4, name: 'CFA (Certificate in Tally + GST)', slug: 'cfa', description: 'Complete Tally and GST training', image: '📋' },
      { id: 5, name: 'Financial Accounting', slug: 'financial-accounting', description: 'Professional financial accounting course', image: '💰' },
      { id: 6, name: 'Graphic Designing', slug: 'graphic-designing', description: 'Adobe Photoshop, Illustrator, CorelDRAW', image: '🖼️' },
      { id: 7, name: 'Digital Marketing', slug: 'digital-marketing', description: 'Complete digital marketing strategies and tools', image: '📱' },
      { id: 8, name: 'Web Designing', slug: 'web-designing', description: 'HTML, CSS, JavaScript, and modern web design', image: '🎨' },
      { id: 9, name: 'Web Development', slug: 'web-development', description: 'Full-stack web development training', image: '🌐' },
      { id: 10, name: 'FullStack - MERN', slug: 'mern-fullstack', description: 'MongoDB, Express, React, Node.js', image: '🌐' },
      { id: 11, name: 'Data Analytics', slug: 'data-analytics', description: 'Data analysis and visualization techniques', image: '📈' }
    ],
    programming: [
      { id: 1, name: 'C Language', slug: 'c-language', description: 'Fundamentals of C programming', image: '💻' },
      { id: 2, name: 'C++ Language', slug: 'c-plus-plus', description: 'Object-oriented programming with C++', image: '⚙️' },
      { id: 3, name: 'Python Language', slug: 'python', description: 'Python programming for everyone', image: '🐍' },
      { id: 4, name: 'Java Language', slug: 'java', description: 'Java programming and development', image: '☕' },
      { id: 5, name: 'Node Js', slug: 'nodejs', description: 'Server-side JavaScript development', image: '🟢' },
      { id: 6, name: 'React Js', slug: 'reactjs', description: 'Modern React.js development', image: '⚛️' },
      { id: 7, name: 'SQL', slug: 'sql', description: 'Database management and SQL queries', image: '🗄️' },
      { id: 8, name: 'Data Structures and Algorithms', slug: 'dsa', description: 'DSA for competitive programming', image: '📚' },
      { id: 9, name: 'Scratch Programming', slug: 'scratch', description: 'Visual programming for beginners', image: '🎮' },
      { id: 10, name: 'Artificial Intelligence & Machine Learning', slug: 'ai-ml', description: 'AI and ML fundamentals', image: '🤖' }
    ]
  }

  return (
    <>
      <Helmet>
        <title>All Courses - CNC Infotech | IT Education Courses in Jaipur</title>
        <meta name="description" content="Browse all IT courses offered by CNC Infotech including Diploma Courses, Government Courses, Certificate Courses, and Programming Courses. Enroll now!" />
        <meta name="keywords" content="IT Courses, Computer Courses, Programming Courses, Web Development, Digital Marketing, Graphic Designing, Jaipur Courses" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Course",
            "name": "CNC Infotech Courses",
            "description": "Comprehensive IT education courses",
            "provider": {
              "@type": "Organization",
              "name": "CNC Infotech"
            }
          })}
        </script>
      </Helmet>
      <div className="courses-page">
        <section className="courses-hero">
          <div className="container">
            <h1>All Courses</h1>
            <p>Choose from our comprehensive range of IT courses</p>
          </div>
        </section>

        <section className="courses-content section">
          <div className="container">
            <div className="course-category-section" id="diploma-courses">
              <h2>Diploma Courses</h2>
              <div className="courses-list">
                {allCourses.diploma.map(course => (
                  <div key={course.id} className="course-item">
                    <div className="course-image">
                      <span className="course-emoji">{course.image}</span>
                    </div>
                    <h3>{course.name}</h3>
                    <p>{course.description}</p>
                    <Link to={`/course/${course.slug}`} className="btn btn-primary">View Details</Link>
                  </div>
                ))}
              </div>
            </div>

            <div className="course-category-section" id="government-courses">
              <h2>Government Courses</h2>
              <div className="courses-list">
                {allCourses.government.map(course => (
                  <div key={course.id} className="course-item">
                    <div className="course-image">
                      <span className="course-emoji">{course.image}</span>
                    </div>
                    <h3>{course.name}</h3>
                    <p>{course.description}</p>
                    <Link to={`/course/${course.slug}`} className="btn btn-primary">View Details</Link>
                  </div>
                ))}
              </div>
            </div>

            <div className="course-category-section" id="certificate-courses">
              <h2>Certificate Courses</h2>
              <div className="courses-list">
                {allCourses.certificate.map(course => (
                  <div key={course.id} className="course-item">
                    <div className="course-image">
                      <span className="course-emoji">{course.image}</span>
                    </div>
                    <h3>{course.name}</h3>
                    <p>{course.description}</p>
                    <Link to={`/course/${course.slug}`} className="btn btn-primary">View Details</Link>
                  </div>
                ))}
              </div>
            </div>

            <div className="course-category-section" id="programming-courses">
              <h2>Programming Courses</h2>
              <div className="courses-list">
                {allCourses.programming.map(course => (
                  <div key={course.id} className="course-item">
                    <div className="course-image">
                      <span className="course-emoji">{course.image}</span>
                    </div>
                    <h3>{course.name}</h3>
                    <p>{course.description}</p>
                    <Link to={`/course/${course.slug}`} className="btn btn-primary">View Details</Link>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}

export default Courses
