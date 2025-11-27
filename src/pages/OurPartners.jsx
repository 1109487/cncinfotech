import { Helmet } from 'react-helmet-async'
import './OurPartners.css'

const OurPartners = () => {
  const partners = [
    {
      category: 'Affiliated Institutions',
      items: [
        { name: 'RKCL', description: 'Rajasthan Knowledge Corporation Limited' },
        { name: 'VMOU', description: 'Vardhman Mahaveer Open University' },
        { name: 'Government of Rajasthan', description: 'Official Training Partner' }
      ]
    },
    {
      category: 'Placement Partners',
      items: [
        { name: 'Tech Solutions Pvt. Ltd.', description: 'IT Services Company' },
        { name: 'Digital Agency Inc.', description: 'Digital Marketing Agency' },
        { name: 'Software Development Co.', description: 'Software Development Firm' }
      ]
    },
    {
      category: 'Training Partners',
      items: [
        { name: 'Industry Experts', description: 'Certified Trainers' },
        { name: 'IT Companies', description: 'Collaborative Training Programs' }
      ]
    },
    {
      category: 'Government Affiliations',
      items: [
        { name: 'RS-CIT', description: 'Rajasthan State Certificate' },
        { name: 'RS-CFA', description: 'Rajasthan State Certificate in Financial Accounting' }
      ]
    }
  ]

  return (
    <>
      <Helmet>
        <title>Our Partners - CNC Infotech | Affiliations & Collaborations</title>
        <meta name="description" content="CNC Infotech partners with leading institutions, placement companies, and government organizations for quality education and career opportunities." />
      </Helmet>
      <div className="partners-page">
        <section className="partners-hero">
          <div className="container">
            <h1>Our Partners</h1>
            <p>Building strong partnerships for your success</p>
          </div>
        </section>

        <section className="partners-content section">
          <div className="container">
            {partners.map((partnerCategory, index) => (
              <div key={index} className="partner-category">
                <h2>{partnerCategory.category}</h2>
                <div className="partners-grid">
                  {partnerCategory.items.map((partner, idx) => (
                    <div key={idx} className="partner-card">
                      <div className="partner-logo">
                        <span className="partner-icon">🤝</span>
                      </div>
                      <h3>{partner.name}</h3>
                      <p>{partner.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  )
}

export default OurPartners
