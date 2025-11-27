import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import './Gallery.css'

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null)

  const gallerySections = [
    {
      title: 'Exams',
      images: [
        { id: 1, emoji: '📝', alt: 'Exam Session' },
        { id: 2, emoji: '📋', alt: 'Exam Hall' },
        { id: 3, emoji: '✍️', alt: 'Students Writing Exam' }
      ]
    },
    {
      title: 'Events',
      images: [
        { id: 4, emoji: '🎉', alt: 'Institute Event' },
        { id: 5, emoji: '🎊', alt: 'Celebration' },
        { id: 6, emoji: '🎈', alt: 'Event Celebration' }
      ]
    },
    {
      title: 'Prize Distribution',
      images: [
        { id: 7, emoji: '🏆', alt: 'Prize Distribution' },
        { id: 8, emoji: '🥇', alt: 'Award Ceremony' },
        { id: 9, emoji: '🎖️', alt: 'Recognition' }
      ]
    },
    {
      title: 'Classroom Activities',
      images: [
        { id: 10, emoji: '👨‍🏫', alt: 'Classroom Teaching' },
        { id: 11, emoji: '👨‍🎓', alt: 'Students Learning' },
        { id: 12, emoji: '💻', alt: 'Practical Training' }
      ]
    },
    {
      title: 'Certificate Distribution',
      images: [
        { id: 13, emoji: '📜', alt: 'Certificate Ceremony' },
        { id: 14, emoji: '🎓', alt: 'Graduation' },
        { id: 15, emoji: '📄', alt: 'Certificate' }
      ]
    },
    {
      title: 'Lab Sessions',
      images: [
        { id: 16, emoji: '🖥️', alt: 'Computer Lab' },
        { id: 17, emoji: '💻', alt: 'Lab Practice' },
        { id: 18, emoji: '🔬', alt: 'Practical Session' }
      ]
    }
  ]

  const openLightbox = (image) => {
    setSelectedImage(image)
  }

  const closeLightbox = () => {
    setSelectedImage(null)
  }

  return (
    <>
      <Helmet>
        <title>Gallery - CNC Infotech | Photos & Events</title>
        <meta name="description" content="View photos from CNC Infotech - Exams, Events, Prize Distribution, Classroom Activities, Certificate Distribution, and Lab Sessions." />
      </Helmet>
      <div className="gallery-page">
        <section className="gallery-hero">
          <div className="container">
            <h1>Gallery</h1>
            <p>Explore our institute activities and events</p>
          </div>
        </section>

        <section className="gallery-content section">
          <div className="container">
            {gallerySections.map((section, sectionIndex) => (
              <div key={sectionIndex} className="gallery-section">
                <h2>{section.title}</h2>
                <div className="gallery-grid">
                  {section.images.map((image) => (
                    <div
                      key={image.id}
                      className="gallery-item"
                      onClick={() => openLightbox(image)}
                    >
                      <div className="gallery-image">
                        <span className="gallery-emoji">{image.emoji}</span>
                      </div>
                      <p>{image.alt}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {selectedImage && (
          <div className="lightbox" onClick={closeLightbox}>
            <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
              <button className="lightbox-close" onClick={closeLightbox}>×</button>
              <div className="lightbox-image">
                <span className="lightbox-emoji">{selectedImage.emoji}</span>
                <p>{selectedImage.alt}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  )
}

export default Gallery
