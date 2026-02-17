import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import './ProjectDetail.css';

const ProjectDetail = () => {
  const { projectId } = useParams();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    interest: ''
  });

  // Project database
  const projectsData = {
    'hkt-grand-villas': {
      title: 'HKT Grand Villas',
      location: 'Sector 82, Gurugram',
      type: 'Residential',
      status: 'Completed',
      heroImage: 'https://images.unsplash.com/photo-1600596542815-e32c12e32d34?w=1200&q=80',
      highlights: {
        area: '15 Acres',
        areaDesc: 'Land Area',
        units: '250 Villas',
        unitsDesc: 'Luxury Units',
        possession: '2023',
        possessionDesc: 'Handover'
      },
      overview: 'HKT Grand Villas represents the pinnacle of luxury living in Gurugram. This exclusive gated community features 250 premium villas with world-class amenities, lush green landscapes, and state-of-the-art security systems.',
      unitTypes: ['3 BHK Villa', '4 BHK Villa', '5 BHK Villa', 'Duplex Villa'],
      amenities: [
        { icon: '🏊', name: 'Swimming Pool' },
        { icon: '🏋️', name: 'Gymnasium' },
        { icon: '🧸', name: 'Kids Play Area' },
        { icon: '🛡️', name: '24/7 Security' },
        { icon: '🌳', name: 'Landscaped Gardens' },
        { icon: '🎾', name: 'Tennis Court' },
        { icon: '🎉', name: 'Clubhouse' },
        { icon: '🔋', name: 'Power Backup' }
      ],
      gallery: [
        'https://images.unsplash.com/photo-1600596542815-e32c12e32d34?w=800&q=80',
        'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80',
        'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80',
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
        'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&q=80',
        'https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=800&q=80'
      ]
    },
    'cyber-park-one': {
      title: 'Cyber Park One',
      location: 'Connaught Place, New Delhi',
      type: 'Commercial',
      status: 'Completed',
      heroImage: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80',
      highlights: {
        area: '1.2 Lakh Sq.Ft',
        areaDesc: 'Built-up Area',
        units: '12 Floors',
        unitsDesc: 'High Rise',
        possession: '2022',
        possessionDesc: 'Occupied'
      },
      overview: 'Cyber Park One is a Grade A commercial complex in the heart of New Delhi. Featuring modern office spaces with cutting-edge infrastructure, this building offers premium work environments for leading businesses.',
      unitTypes: ['Office Space 1000 Sq.Ft', 'Office Space 2000 Sq.Ft', 'Office Space 5000 Sq.Ft', 'Full Floor'],
      amenities: [
        { icon: '🅿️', name: 'Parking' },
        { icon: '🔒', name: 'Security' },
        { icon: '📶', name: 'High Speed WiFi' },
        { icon: '❄️', name: 'Central AC' },
        { icon: '☕', name: 'Food Court' },
        { icon: '🚪', name: 'Smart Access' },
        { icon: '🔋', name: 'Power Backup' },
        { icon: '🏢', name: 'Conference Rooms' }
      ],
      gallery: [
        'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80',
        'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&q=80',
        'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80',
        'https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=800&q=80',
        'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800&q=80',
        'https://images.unsplash.com/photo-1497215842964-222b430dc094?w=800&q=80'
      ]
    },
    'hkt-resort': {
      title: 'The HKT Resort',
      location: 'Manali, Himachal Pradesh',
      type: 'Hospitality',
      status: 'Under Construction',
      heroImage: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=80',
      highlights: {
        area: '5 Acres',
        areaDesc: 'Property Area',
        units: '100 Rooms',
        unitsDesc: 'Luxury Suites',
        possession: '2026',
        possessionDesc: 'Expected Launch'
      },
      overview: 'The HKT Resort in Manali offers a luxury mountain retreat experience. Nestled in the Himalayas, this boutique resort features premium suites, spa facilities, and breathtaking valley views.',
      unitTypes: ['Deluxe Room', 'Premium Suite', 'Valley View Suite', 'Presidential Suite'],
      amenities: [
        { icon: '🏊', name: 'Heated Pool' },
        { icon: '💆', name: 'Spa & Wellness' },
        { icon: '🍽️', name: 'Multi-cuisine Restaurant' },
        { icon: '🎿', name: 'Adventure Sports' },
        { icon: '🌄', name: 'Valley Views' },
        { icon: '🔥', name: 'Bonfire Area' },
        { icon: '🚗', name: 'Valet Parking' },
        { icon: '📶', name: 'High Speed WiFi' }
      ],
      gallery: [
        'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80',
        'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&q=80',
        'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80',
        'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80',
        'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80',
        'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=80'
      ]
    },
    'logistics-hub': {
      title: 'Logistics Hub Noida',
      location: 'Greater Noida Expressway',
      type: 'Industrial',
      status: 'Completed',
      heroImage: 'https://images.unsplash.com/photo-1591474200742-8e512e6f98f8?w=1200&q=80',
      highlights: {
        area: '10 Acres',
        areaDesc: 'Total Area',
        units: '5 Warehouses',
        unitsDesc: 'Grade A',
        possession: '2023',
        possessionDesc: 'Ready to Move'
      },
      overview: 'Modern warehousing and logistics facility on the Greater Noida Expressway. This Grade A industrial complex offers excellent connectivity, advanced security systems, and state-of-the-art infrastructure for logistics operations.',
      unitTypes: ['Warehouse 10,000 Sq.Ft', 'Warehouse 20,000 Sq.Ft', 'Warehouse 50,000 Sq.Ft', 'Custom Build'],
      amenities: [
        { icon: '🚛', name: 'Loading Docks' },
        { icon: '🔒', name: 'CCTV Security' },
        { icon: '🔋', name: 'Backup Power' },
        { icon: '📦', name: 'Storage Systems' },
        { icon: '🛣️', name: 'Expressway Access' },
        { icon: '📡', name: 'GPS Tracking' },
        { icon: '🏢', name: 'Office Space' },
        { icon: '🚪', name: 'Automated Entry' }
      ],
      gallery: [
        'https://images.unsplash.com/photo-1591474200742-8e512e6f98f8?w=800&q=80',
        'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80',
        'https://images.unsplash.com/photo-1553413077-190dd305871c?w=800&q=80',
        'https://images.unsplash.com/photo-1565793298595-6a879b1d9492?w=800&q=80',
        'https://images.unsplash.com/photo-1587293852726-70cdb56c2866?w=800&q=80',
        'https://images.unsplash.com/photo-1553413077-190dd305871c?w=800&q=80'
      ]
    }
  };

  const project = projectsData[projectId] || projectsData['hkt-grand-villas'];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you! Our team will contact you soon.');
    setFormData({ name: '', email: '', phone: '', interest: '' });
  };

  return (
    <div className="project-detail-page">
      {/* Project Hero */}
      <div className="p-hero" style={{ backgroundImage: `url(${project.heroImage})` }}>
        <div className="p-hero-content container">
          <span className={`status-badge ${project.status === 'Completed' ? 'completed' : 'ongoing'}`}>
            {project.status}
          </span>
          <h1>{project.title}</h1>
          <p>{project.location} • {project.type}</p>
        </div>
      </div>

      {/* Sticky Sub Navigation */}
      <div className="sub-nav">
        <div className="container">
          <a href="#overview">Overview</a>
          <a href="#amenities">Amenities</a>
          <a href="#gallery">Gallery</a>
          <a href="#location">Location</a>
          <a href="#brochure" className="download-link">⬇ Download Brochure</a>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="container grid-main">
        <div className="main-content">
          {/* Overview Section */}
          <div id="overview">
            <h2>Project Overview</h2>
            <div className="highlights">
              <div className="hl-item">
                <strong>{project.highlights.area}</strong>
                <span>{project.highlights.areaDesc}</span>
              </div>
              <div className="hl-item">
                <strong>{project.highlights.units}</strong>
                <span>{project.highlights.unitsDesc}</span>
              </div>
              <div className="hl-item">
                <strong>{project.highlights.possession}</strong>
                <span>{project.highlights.possessionDesc}</span>
              </div>
            </div>
            <p className="overview-text">{project.overview}</p>

            <div className="unit-types">
              <h3>Available Unit Types</h3>
              <div className="unit-type-grid">
                {project.unitTypes.map((unit, idx) => (
                  <div key={idx} className="unit-type-card">
                    <span className="unit-check">✓</span>
                    {unit}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Amenities Section */}
          <div id="amenities">
            <h2>World Class Amenities</h2>
            <div className="amenity-grid">
              {project.amenities.map((amenity, idx) => (
                <div key={idx} className="amenity">
                  <span className="amenity-icon">{amenity.icon}</span>
                  <span className="amenity-name">{amenity.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Gallery Section */}
          <div id="gallery">
            <h2>Gallery</h2>
            <div className="gallery-grid">
              {project.gallery.map((img, idx) => (
                <div key={idx} className="gal-img" style={{ backgroundImage: `url(${img})` }}></div>
              ))}
            </div>
          </div>

          {/* Location Section */}
          <div id="location">
            <h2>Location</h2>
            <div className="map-container">
              <iframe
                title="Project Location"
                src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.0!2d77.2!3d28.6!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2z${project.location}!5e0!3m2!1sen!2sin!4v1234567890`}
                width="100%"
                height="400"
                style={{ border: 0, borderRadius: '8px' }}
                allowFullScreen=""
                loading="lazy"
              ></iframe>
            </div>
          </div>
        </div>

        {/* Sidebar - Enquiry Form */}
        <div className="sidebar">
          <div className="enquiry-form">
            <h3>Interested in this Project?</h3>
            <p className="form-subtitle">Fill in your details to request a site visit or call back.</p>
            
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <input
                  type="text"
                  name="name"
                  className="form-input"
                  placeholder="Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <input
                  type="email"
                  name="email"
                  className="form-input"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <input
                  type="tel"
                  name="phone"
                  className="form-input"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <select
                  name="interest"
                  className="form-input"
                  value={formData.interest}
                  onChange={handleChange}
                  required
                >
                  <option value="">Interested In</option>
                  {project.unitTypes.map((unit, idx) => (
                    <option key={idx} value={unit}>{unit}</option>
                  ))}
                </select>
              </div>
              
              <button type="submit" className="btn btn-full">Request Call Back</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;
