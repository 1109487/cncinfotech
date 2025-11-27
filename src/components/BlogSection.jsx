import './BlogSection.css'

const BlogSection = () => {
  const blogs = [
    {
      id: 1,
      title: 'Enrich Your Mind Envision Your Future Education for Success',
      category: 'Finance',
      date: '11 Jul, 2023',
      image: '📚'
    },
    {
      id: 2,
      title: 'Gain insights into how parents can support childs Education',
      category: 'Health',
      date: '11 Jul, 2023',
      image: '👨‍👩‍👧'
    },
    {
      id: 3,
      title: 'University class starting soon while the lovely valley team',
      category: 'Design',
      date: '11 Jul, 2023',
      image: '🎓'
    },
    {
      id: 4,
      title: 'Learn how to take extensive and organized notes to',
      category: 'Design',
      date: '11 Jul, 2023',
      image: '📝'
    }
  ]

  return (
    <section className="blog-section section">
      <div className="container">
        <h2 className="section-title">Latest News & Blog</h2>
        <p className="section-subtitle">
          Get Every Single Updates about our courses and educational insights
        </p>
        <div className="blog-grid">
          {blogs.map(blog => (
            <article key={blog.id} className="blog-card">
              <div className="blog-image">
                <span className="blog-emoji">{blog.image}</span>
              </div>
              <div className="blog-content">
                <div className="blog-meta">
                  <span className="blog-date">{blog.date}</span>
                  <span className="blog-category">{blog.category}</span>
                </div>
                <h3>{blog.title}</h3>
                <a href="#" className="blog-link">Read More →</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default BlogSection
