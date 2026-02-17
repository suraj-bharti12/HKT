import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  const capabilities = [
    {
      icon: '🏠',
      title: 'Residential',
      items: [
        { name: 'Villas', desc: 'Design & build premium homes.' },
        { name: 'Independent Floors', desc: 'Low-rise dwellings.' },
        { name: 'Group Housing', desc: 'Apartments & condos.' },
        { name: 'Green Construction', desc: 'Eco-friendly materials.' }
      ]
    },
    {
      icon: '🏢',
      title: 'Commercial',
      items: [
        { name: 'Offices', desc: 'Corporate complexes & SCOs.' },
        { name: 'Retail', desc: 'Malls & shopping centers.' },
        { name: 'Industrial', desc: 'Warehousing & logistics.' },
        { name: 'Hospitality', desc: 'Hotels & resorts.' }
      ]
    },
    {
      icon: '🏙️',
      title: 'Townships',
      items: [
        { name: 'Integrated', desc: 'Mixed-use developments.' },
        { name: 'Affordable Housing', desc: 'Quality living for all.' },
        { name: 'Thematic', desc: 'Community-focused living.' },
        { name: 'Workspaces', desc: 'Co-working hubs.' }
      ]
    }
  ];

  const projects = [
    {
      id: 'hkt-grand-villas',
      title: 'HKT Grand Villas',
      location: 'Gurugram, Haryana',
      type: 'Residential',
      image: 'https://images.unsplash.com/photo-1600596542815-e32c12e32d34?w=1000&q=80'
    },
    {
      id: 'cyber-park-one',
      title: 'Cyber Park One',
      location: 'New Delhi',
      type: 'Commercial',
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1000&q=80'
    },
    {
      id: 'hkt-resort',
      title: 'The HKT Resort',
      location: 'Manali',
      type: 'Hospitality',
      image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1000&q=80'
    },
    {
      id: 'logistics-hub',
      title: 'Logistics Hub',
      location: 'Noida Expressway',
      type: 'Industrial',
      image: 'https://images.unsplash.com/photo-1591474200742-8e512e6f98f8?w=1000&q=80'
    }
  ];

  const partnerships = [
    {
      title: 'Landowner Collaborations',
      desc: 'We partner with landowners to develop premium assets through Joint Development Agreements.'
    },
    {
      title: 'Joint Ventures',
      desc: 'Strategic alliances for large-scale township and commercial execution.'
    },
    {
      title: 'Investor Relations',
      desc: 'Secure high-yield opportunities in emerging real estate markets with HKT.'
    }
  ];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Developing Urban Spaces</h1>
          <p>Building Legacies Since 1987</p>
          <div className="hero-buttons">
            <Link to="/projects" className="btn">Explore Projects</Link>
            <Link to="/contact" className="btn btn-outline">Partner With Us</Link>
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="section about-preview">
        <div className="container">
          <div className="about-grid">
            <div className="about-text">
              <span className="eyebrow">Est. 1987</span>
              <h2>Building a Better Tomorrow</h2>
              <p>
                With over 35 years of excellence, HKT Group stands as a trusted name in real estate development. 
                From luxury villas to integrated townships, we transform visions into thriving communities.
              </p>
              <Link to="/about" className="btn">Learn More About Us</Link>
            </div>
            <div className="about-image">
              <img 
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80" 
                alt="HKT Development"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="section bg-light capabilities">
        <div className="container">
          <div className="section-header">
            <h2>Our Capabilities</h2>
            <p>We deliver end-to-end real estate solutions across multiple sectors.</p>
          </div>

          <div className="capabilities-grid">
            {capabilities.map((cap, index) => (
              <div key={index} className="cap-card">
                <div className="cap-icon">{cap.icon}</div>
                <h3>{cap.title}</h3>
                <ul className="cap-list">
                  {cap.items.map((item, idx) => (
                    <li key={idx}>
                      <strong>{item.name}:</strong> {item.desc}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="section projects">
        <div className="container">
          <div className="section-header">
            <h2>Featured Projects</h2>
            <p>A glimpse into our portfolio of excellence.</p>
          </div>

          <div className="projects-wrapper">
            {projects.map((project, index) => (
              <Link to={`/projects/${project.id}`} key={index} className="project-card">
                <img src={project.image} alt={project.title} />
                <div className="project-overlay">
                  <span className="project-tag">{project.type}</span>
                  <h3>{project.title}</h3>
                  <p>{project.location}</p>
                </div>
              </Link>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '40px' }}>
            <Link to="/projects" className="btn" style={{ borderColor: 'var(--primary-color)', color: 'var(--primary-color)', background: 'transparent' }}>
              View All Projects
            </Link>
          </div>
        </div>
      </section>

      {/* Partnerships */}
      <section className="section partnerships">
        <div className="container">
          <div className="section-header">
            <h2 style={{ color: 'white' }}>Partnerships</h2>
            <p style={{ color: 'rgba(255,255,255,0.8)' }}>Unlock maximum value from your assets.</p>
          </div>

          <div className="partnership-grid">
            {partnerships.map((partnership, index) => (
              <div key={index} className="partner-col">
                <h3>{partnership.title}</h3>
                <p>{partnership.desc}</p>
                <Link to="/contact" style={{ textDecoration: 'underline', color: 'var(--accent-color)' }}>
                  Learn More
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Buyer's Corner */}
      <section className="section bg-light">
        <div className="container">
          <div className="buyers-box">
            <div>
              <h3>First Time Home Buyer?</h3>
              <p>Check out our comprehensive Buying Guide and FAQs to make an informed decision.</p>
            </div>
            <div>
              <Link to="/contact" className="btn">Visit Buyer's Corner</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
