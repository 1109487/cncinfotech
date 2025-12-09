import { Helmet } from 'react-helmet-async'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'
import './Network.css'
import locationsData from '../data/locations.json'

// Fix for default marker icon in React-Leaflet
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
})

const Network = () => {
  // Center of Rajasthan for map view
  const rajasthanCenter = [26.5, 74.5]
  const zoomLevel = 7

  return (
    <>
      <Helmet>
        <title>Network - CNC Infotech | Our Locations Across Rajasthan</title>
        <meta name="description" content="Find CNC Infotech centers across Rajasthan. View our network of locations with contact details, addresses, and contact persons." />
        <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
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
              <div className="map-container">
                <MapContainer
                  center={rajasthanCenter}
                  zoom={zoomLevel}
                  style={{ height: '500px', width: '100%', borderRadius: '12px' }}
                  scrollWheelZoom={true}
                >
                  <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  />
                  {locationsData.map((location) => (
                    <Marker
                      key={location.id}
                      position={[location.latitude, location.longitude]}
                    >
                      <Popup>
                        <div className="map-popup">
                          <h4>{location.centerName}</h4>
                          <p><strong>Address:</strong> {location.address}</p>
                          <p><strong>Contact Person:</strong> {location.contactPerson}</p>
                          <p><strong>Phone:</strong> <a href={`tel:${location.phone}`}>{location.phone}</a></p>
                          <p><strong>Email:</strong> <a href={`mailto:${location.email}`}>{location.email}</a></p>
                        </div>
                      </Popup>
                    </Marker>
                  ))}
                </MapContainer>
              </div>
            </div>

            <div className="locations-grid">
              {locationsData.map(location => (
                <div key={location.id} className="location-card">
                  <div className="location-header">
                    <div className="location-icon">📍</div>
                    <h3>{location.centerName}</h3>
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
