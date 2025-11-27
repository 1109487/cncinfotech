import './Teachers.css'

const Teachers = () => {
  const teachers = [
    {
      id: 1,
      name: 'Expert Instructor',
      role: 'Web Development Instructor',
      image: '👨‍💼'
    },
    {
      id: 2,
      name: 'Expert Instructor',
      role: 'Digital Marketing Instructor',
      image: '👩‍💼'
    },
    {
      id: 3,
      name: 'Expert Instructor',
      role: 'Graphic Design Instructor',
      image: '👨‍🎨'
    }
  ]

  return (
    <section className="teachers section">
      <div className="container">
        <h2 className="section-title">Our Course Teachers</h2>
        <p className="section-subtitle">
          Learn from industry experts with years of experience in their respective fields
        </p>
        <div className="teachers-grid">
          {teachers.map(teacher => (
            <div key={teacher.id} className="teacher-card">
              <div className="teacher-image">
                <span className="teacher-emoji">{teacher.image}</span>
              </div>
              <h3>{teacher.name}</h3>
              <p>{teacher.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Teachers
