import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer>
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <div className="footer-logo">
              <span className="logo-hkt">HKT</span>
              <span className="logo-group">GROUP</span>
            </div>
            <p className="footer-address">
              HKT Centre, 5, Ground Floor,<br />
              Pusa Road, New Delhi 110005
            </p>
            <p className="footer-contact">
              <strong>T:</strong> +91 (0) 11 4248 2666
            </p>
            <p className="footer-contact">
              <strong>E:</strong> info@hktgroup.in
            </p>
          </div>

          <div className="footer-col">
            <h4>Company</h4>
            <ul>
              <li><Link to="/about">Who We Are</Link></li>
              <li><Link to="/about#why-hkt">Why HKT</Link></li>
              <li><Link to="/about#team">The Team</Link></li>
              <li><Link to="/contact">Careers</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Projects</h4>
            <ul>
              <li><Link to="/projects?type=residential">Residential</Link></li>
              <li><Link to="/projects?type=commercial">Commercial</Link></li>
              <li><Link to="/projects?type=townships">Townships</Link></li>
              <li><Link to="/projects?type=upcoming">Upcoming</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Resources</h4>
            <ul>
              <li><Link to="/contact">Buyer's Guide</Link></li>
              <li><Link to="/contact">Media & News</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
              <li><Link to="/contact">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2025 HKT Group. All Rights Reserved. Building Legacies.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
