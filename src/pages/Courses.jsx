import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { getAllCourses } from '../data/coursesData'
import './Courses.css'

const Courses = () => {
  const allCoursesData = getAllCourses()
  
  // Group courses by category
  const allCourses = {
    diploma: allCoursesData.filter(c => c.category === 'Diploma Courses'),
    government: allCoursesData.filter(c => c.category === 'Government Courses'),
    certificate: allCoursesData.filter(c => c.category === 'Certificate Courses'),
    programming: allCoursesData.filter(c => c.category === 'Programming Courses')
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
                {allCourses.diploma.map(course => {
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
                    <div key={course.id} className="course-item">
                      <div className="course-image" style={imageStyle}>
                        <div className="course-image-overlay"></div>
                      </div>
                      <h3>{course.name}</h3>
                      <p>{course.description}</p>
                      <Link to={`/course/${course.id}`} className="btn btn-primary">View Details</Link>
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="course-category-section" id="government-courses">
              <h2>Government Courses</h2>
              <div className="courses-list">
                {allCourses.government.map(course => {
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
                    <div key={course.id} className="course-item">
                      <div className="course-image" style={imageStyle}>
                        <div className="course-image-overlay"></div>
                      </div>
                      <h3>{course.name}</h3>
                      <p>{course.description}</p>
                      <Link to={`/course/${course.id}`} className="btn btn-primary">View Details</Link>
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="course-category-section" id="certificate-courses">
              <h2>Certificate Courses</h2>
              <div className="courses-list">
                {allCourses.certificate.map(course => {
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
                    <div key={course.id} className="course-item">
                      <div className="course-image" style={imageStyle}>
                        <div className="course-image-overlay"></div>
                      </div>
                      <h3>{course.name}</h3>
                      <p>{course.description}</p>
                      <Link to={`/course/${course.id}`} className="btn btn-primary">View Details</Link>
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="course-category-section" id="programming-courses">
              <h2>Programming Courses</h2>
              <div className="courses-list">
                {allCourses.programming.map(course => {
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
                    <div key={course.id} className="course-item">
                      <div className="course-image" style={imageStyle}>
                        <div className="course-image-overlay"></div>
                      </div>
                      <h3>{course.name}</h3>
                      <p>{course.description}</p>
                      <Link to={`/course/${course.id}`} className="btn btn-primary">View Details</Link>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}

export default Courses
