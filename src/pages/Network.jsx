import { Helmet } from 'react-helmet-async'
import './Network.css'

const Network = () => {
  const locations = [
    {
      id: 1,
      name: 'CNC Infotech - Jaipur',
      address: '3/322 Near Sabji Mandi, Sector 3, Malviya Nagar, Jaipur 302017',
      contactPerson: 'Mr. Rajesh Kumar',
      phone: '+91-9649900725',
      email: 'cncdost@gmail.com'
    },
    {
      id: 2,
      name: 'CNC Infotech - Ajmer',
      address: '123 Main Street, Ajmer, Rajasthan 305001',
      contactPerson: 'Mr. Amit Sharma',
      phone: '+91-9876543210',
      email: 'ajmer@cncinfotech.in'
    },
    {
      id: 3,
      name: 'CNC Infotech - Udaipur',
      address: '456 Lake Road, Udaipur, Rajasthan 313001',
      contactPerson: 'Ms. Priya Singh',
      phone: '+91-9876543211',
      email: 'udaipur@cncinfotech.in'
    },
    {
      id: 4,
      name: 'CNC Infotech - Kota',
      address: '789 Education Hub, Kota, Rajasthan 324001',
      contactPerson: 'Mr. Vikash Meena',
      phone: '+91-9876543212',
      email: 'kota@cncinfotech.in'
    },
    {
      id: 5,
      name: 'CNC Infotech - Jodhpur',
      address: '321 Fort Road, Jodhpur, Rajasthan 342001',
      contactPerson: 'Mr. Rahul Verma',
      phone: '+91-9876543213',
      email: 'jodhpur@cncinfotech.in'
    },
    {
      id: 6,
      name: 'CNC Infotech - Bikaner',
      address: '654 Heritage Street, Bikaner, Rajasthan 334001',
      contactPerson: 'Ms. Sneha Patel',
      phone: '+91-9876543214',
      email: 'bikaner@cncinfotech.in'
    }
  ]

  return (
    <>
      <Helmet>
        <title>Network - CNC Infotech | Our Locations Across Rajasthan</title>
        <meta name="description" content="Find CNC Infotech centers across Rajasthan. View our network of locations with contact details, addresses, and contact persons." />
      </Helmet>
      <div className="network-page">
        <section className="network-hero">
          <div className="container">
            <h1>Our Network</h1>
            <p>Expanding IT education across Rajasthan</p>
          </div>
        </section>

        <section className="network-content section">
          <div className="container">
            <div className="network-intro">
              <h2>Our Locations</h2>
              <p>
                CNC Infotech has established a strong network of centers across Rajasthan to make quality IT education accessible to students in every corner of the state. Find our center nearest to you.
              </p>
            </div>

            <div className="map-section">
              <h3>Rajasthan Map</h3>
              <div className="map-container">
                <div className="rajasthan-map">
                  <div className="map-placeholder">
                    <svg viewBox="0 0 400 500" className="rajasthan-svg">
                      {/* Simplified Rajasthan map outline */}
                      <path
                        d="M 100 50 L 350 50 L 380 150 L 350 300 L 300 400 L 200 450 L 100 400 L 50 250 L 50 100 Z"
                        fill="#f0f0f0"
                        stroke="#333"
                        strokeWidth="2"
                      />
                      {/* Location markers */}
                      {locations.map((location, index) => {
                        const positions = [
                          { x: 200, y: 200 }, // Jaipur
                          { x: 180, y: 250 }, // Ajmer
                          { x: 150, y: 350 }, // Udaipur
                          { x: 250, y: 300 }, // Kota
                          { x: 120, y: 250 }, // Jodhpur
                          { x: 100, y: 200 }  // Bikaner
                        ]
                        const pos = positions[index] || { x: 200, y: 200 }
                        return (
                          <g key={location.id}>
                            <circle
                              cx={pos.x}
                              cy={pos.y}
                              r="8"
                              fill="#e74c3c"
                              className="location-marker"
                            />
                            <text
                              x={pos.x}
                              y={pos.y - 15}
                              textAnchor="middle"
                              fontSize="10"
                              fill="#333"
                              fontWeight="bold"
                            >
                              {location.name.split(' - ')[1]}
                            </text>
                          </g>
                        )
                      })}
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            <div className="locations-grid">
              {locations.map(location => (
                <div key={location.id} className="location-card">
                  <div className="location-header">
                    <div className="location-icon">📍</div>
                    <h3>{location.name}</h3>
                  </div>
                  <div className="location-details">
                    <div className="detail-item">
                      <strong>Address:</strong>
                      <p>{location.address}</p>
                    </div>
                    <div className="detail-item">
                      <strong>Contact Person:</strong>
                      <p>{location.contactPerson}</p>
                    </div>
                    <div className="detail-item">
                      <strong>Phone:</strong>
                      <a href={`tel:${location.phone}`}>{location.phone}</a>
                    </div>
                    <div className="detail-item">
                      <strong>Email:</strong>
                      <a href={`mailto:${location.email}`}>{location.email}</a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  )
}

export default Network

