import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Projects.css';

const Projects = () => {
  const [filter, setFilter] = useState('all');

  const projects = [
    {
      id: 'hkt-grand-villas',
      title: 'HKT Grand Villas',
      location: 'Sector 82, Gurugram',
      type: 'residential',
      status: 'completed',
      area: '250-400 sq. yards',
      image: 'https://images.unsplash.com/photo-1600596542815-e32c12e32d34?w=800&q=80',
      description: 'Premium luxury villas with modern amenities and green spaces.'
    },
    {
      id: 'cyber-park-one',
      title: 'Cyber Park One',
      location: 'Connaught Place, New Delhi',
      type: 'commercial',
      status: 'completed',
      area: '1.2 Lakh sq.ft',
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80',
      description: 'Grade A commercial complex with state-of-the-art facilities.'
    },
    {
      id: 'hkt-resort',
      title: 'The HKT Resort',
      location: 'Manali, Himachal Pradesh',
      type: 'hospitality',
      status: 'ongoing',
      area: '5 Acres',
      image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80',
      description: 'Boutique resort offering luxury mountain retreat experience.'
    },
    {
      id: 'logistics-hub',
      title: 'Logistics Hub Noida',
      location: 'Greater Noida Expressway',
      type: 'industrial',
      status: 'completed',
      area: '10 Acres',
      image: 'https://images.unsplash.com/photo-1591474200742-8e512e6f98f8?w=800&q=80',
      description: 'Modern warehousing and logistics facility with excellent connectivity.'
    },
    {
      id: 'hkt-green-valley',
      title: 'HKT Green Valley',
      location: 'Sohna Road, Gurugram',
      type: 'township',
      status: 'ongoing',
      area: '50 Acres',
      image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&q=80',
      description: 'Integrated township with residential, commercial and recreational facilities.'
    },
    {
      id: 'pusa-plaza',
      title: 'Pusa Plaza',
      location: 'Pusa Road, New Delhi',
      type: 'commercial',
      status: 'completed',
      area: '80,000 sq.ft',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80',
      description: 'Prime retail and office space in the heart of New Delhi.'
    }
  ];

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(p => p.type === filter);

  return (
    <div className="projects-page">
      {/* Page Hero */}
      <div className="page-hero">
        <div className="hero-overlay">
          <h1>Our Projects</h1>
          <div className="breadcrumb">Home &gt; Projects</div>
        </div>
      </div>

      {/* Intro */}
      <section className="section container">
        <div className="intro-text">
          <h2>Building Excellence Across NCR</h2>
          <p>
            Explore our diverse portfolio of completed and ongoing projects across 
            residential, commercial, and township developments.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="filter-buttons">
          <button 
            className={filter === 'all' ? 'active' : ''} 
            onClick={() => setFilter('all')}
          >
            All Projects
          </button>
          <button 
            className={filter === 'residential' ? 'active' : ''} 
            onClick={() => setFilter('residential')}
          >
            Residential
          </button>
          <button 
            className={filter === 'commercial' ? 'active' : ''} 
            onClick={() => setFilter('commercial')}
          >
            Commercial
          </button>
          <button 
            className={filter === 'township' ? 'active' : ''} 
            onClick={() => setFilter('township')}
          >
            Townships
          </button>
          <button 
            className={filter === 'hospitality' ? 'active' : ''} 
            onClick={() => setFilter('hospitality')}
          >
            Hospitality
          </button>
          <button 
            className={filter === 'industrial' ? 'active' : ''} 
            onClick={() => setFilter('industrial')}
          >
            Industrial
          </button>
        </div>

        {/* Projects Grid */}
        <div className="projects-grid">
          {filteredProjects.map((project, index) => (
            <Link to={`/projects/${project.id}`} key={index} className="project-detailed-card">
              <div className="project-image">
                <img src={project.image} alt={project.title} />
                <div className="project-status">
                  {project.status === 'completed' ? 'Completed' : 'Ongoing'}
                </div>
              </div>
              <div className="project-content">
                <div className="project-type">{project.type}</div>
                <h3>{project.title}</h3>
                <p className="project-location">📍 {project.location}</p>
                <p className="project-description">{project.description}</p>
                <div className="project-meta">
                  <span className="project-area">
                    <strong>Area:</strong> {project.area}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Projects;
