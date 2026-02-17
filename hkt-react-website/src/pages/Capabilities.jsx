import React from 'react';
import './Capabilities.css';

const Capabilities = () => {
  const capabilities = [
    {
      icon: '🏠',
      title: 'Residential Development',
      desc: 'Creating premium living spaces that blend luxury with functionality.',
      services: [
        'Luxury Villas & Bungalows',
        'Independent Builder Floors',
        'Group Housing & Apartments',
        'Penthouses & Duplexes',
        'Green & Sustainable Homes',
        'Smart Home Integration'
      ]
    },
    {
      icon: '🏢',
      title: 'Commercial Development',
      desc: 'Building modern commercial spaces that drive business growth.',
      services: [
        'Corporate Office Complexes',
        'SCO (Shop-Cum-Office)',
        'Retail Malls & Shopping Centers',
        'Warehousing & Logistics',
        'Hotels & Hospitality',
        'Mixed-Use Developments'
      ]
    },
    {
      icon: '🏙️',
      title: 'Township Projects',
      desc: 'Developing integrated communities with world-class amenities.',
      services: [
        'Integrated Townships',
        'Affordable Housing Projects',
        'Gated Communities',
        'Theme-Based Residential',
        'Co-working Spaces',
        'Educational & Healthcare Infrastructure'
      ]
    },
    {
      icon: '🏗️',
      title: 'Construction Management',
      desc: 'End-to-end project execution with timely delivery.',
      services: [
        'Project Planning & Design',
        'Construction Execution',
        'Quality Control & Assurance',
        'Regulatory Compliance',
        'Safety Management',
        'Post-Delivery Support'
      ]
    },
    {
      icon: '🤝',
      title: 'Joint Development',
      desc: 'Partnering with landowners for mutual growth.',
      services: [
        'Joint Development Agreements',
        'Land Acquisition',
        'Development Rights',
        'Revenue Sharing Models',
        'Legal Documentation',
        'Transparent Transactions'
      ]
    },
    {
      icon: '💼',
      title: 'Real Estate Consulting',
      desc: 'Expert guidance for informed investment decisions.',
      services: [
        'Market Research & Analysis',
        'Investment Advisory',
        'Property Valuation',
        'Portfolio Management',
        'RERA Compliance',
        'Exit Strategies'
      ]
    }
  ];

  return (
    <div className="capabilities-page">
      {/* Page Hero */}
      <div className="page-hero">
        <div className="hero-overlay">
          <h1>Our Capabilities</h1>
          <div className="breadcrumb">Home &gt; Capabilities</div>
        </div>
      </div>

      {/* Intro */}
      <section className="section container">
        <div className="intro-text">
          <h2>Comprehensive Real Estate Solutions</h2>
          <p>
            At HKT Group, we offer end-to-end real estate development services across 
            residential, commercial, and township sectors. With 35+ years of experience, 
            we deliver projects that exceed expectations.
          </p>
        </div>
      </section>

      {/* Capabilities Grid */}
      <section className="section bg-light">
        <div className="container">
          <div className="capabilities-detailed-grid">
            {capabilities.map((cap, index) => (
              <div key={index} className="capability-detailed-card">
                <div className="capability-icon">{cap.icon}</div>
                <h3>{cap.title}</h3>
                <p className="capability-desc">{cap.desc}</p>
                <ul className="services-list">
                  {cap.services.map((service, idx) => (
                    <li key={idx}>
                      <span className="checkmark">✓</span>
                      {service}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section cta-section">
        <div className="container">
          <div className="cta-box">
            <h2>Ready to Start Your Project?</h2>
            <p>Let's discuss how we can bring your vision to life.</p>
            <a href="/contact" className="btn btn-gold">Get In Touch</a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Capabilities;
