import React from 'react';
import './About.css';

const About = () => {
  const values = [
    {
      icon: '🏛️',
      title: 'Integrity',
      desc: 'Unwavering transparency in every deal.'
    },
    {
      icon: '🌱',
      title: 'Sustainability',
      desc: 'Eco-friendly codes & circular design.'
    },
    {
      icon: '🤝',
      title: 'Community',
      desc: 'Fostering spaces where people thrive.'
    }
  ];

  const usps = [
    {
      title: 'Legacy',
      desc: 'Over 35 years of proven track record in the NCR region.'
    },
    {
      title: 'Compliance',
      desc: '100% adherence to building codes and legal regulations.'
    },
    {
      title: 'Innovation',
      desc: 'Smart buildings with high-tech integration.'
    },
    {
      title: 'Execution',
      desc: 'Timely delivery and superior construction quality.'
    }
  ];

  const team = [
    {
      name: 'Rajiv Kumar',
      role: 'Managing Director',
      bio: 'Driving the strategic vision of HKT since 1995.',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600&q=80'
    },
    {
      name: 'Simran Kaur',
      role: 'Director of Operations',
      bio: 'Overseeing project execution and quality control.',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&q=80'
    },
    {
      name: 'Amit Singh',
      role: 'Head of Finance',
      bio: 'Managing investor relations and joint ventures.',
      image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=600&q=80'
    }
  ];

  return (
    <div className="about-page">
      {/* Page Hero */}
      <div className="page-hero">
        <div className="hero-overlay">
          <h1>About HKT Group</h1>
          <div className="breadcrumb">Home &gt; About Us</div>
        </div>
      </div>

      {/* Who We Are */}
      <section className="section container">
        <div className="vision-grid">
          <div>
            <h4 className="eyebrow">Who We Are</h4>
            <h2 className="vision-title">Founding Values & Vision</h2>
            <p className="vision-text">
              Since our inception in 1987, HKT Group has been driven by a singular vision: 
              to build not just structures, but legacies. Our track record spans over three 
              decades of delivering high-tech, regulation-compliant developments across 
              Delhi, Haryana, and Punjab.
            </p>
            <p className="vision-text">
              We believe in "Building a Better Tomorrow" by integrating sustainable practices 
              with modern architectural needs.
            </p>
          </div>
          <div>
            <img 
              src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&q=80" 
              alt="Construction Site" 
              className="vision-image"
            />
          </div>
        </div>

        {/* Core Values */}
        <div className="values-list">
          {values.map((value, index) => (
            <div key={index} className="value-box">
              <div className="value-icon">{value.icon}</div>
              <h3>{value.title}</h3>
              <p>{value.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Why HKT */}
      <section className="why-wrapper" id="why-hkt">
        <div className="container">
          <div className="section-title">Why HKT?</div>
          <div className="usp-grid">
            {usps.map((usp, index) => (
              <div key={index} className="usp-item">
                <h3>{usp.title}</h3>
                <p>{usp.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section container" id="team">
        <h2 className="section-title">The HKT Family</h2>
        <div className="team-grid">
          {team.map((member, index) => (
            <div key={index} className="team-card">
              <div className="team-img">
                <img src={member.image} alt={member.name} />
              </div>
              <h3>{member.name}</h3>
              <div className="team-role">{member.role}</div>
              <p className="team-bio">{member.bio}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default About;
