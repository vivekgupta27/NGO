import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>NGO</h3>
            <p>
              Making a difference in our community through compassion, 
              collaboration, and commitment to positive change.
            </p>
            <div className="social-links">
              <a href="#" className="social-link">📘</a>
              <a href="#" className="social-link">🐦</a>
              <a href="#" className="social-link">📷</a>
              <a href="#" className="social-link">💼</a>
            </div>
          </div>
          
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/volunteer">Volunteer</Link></li>
              <li><a href="#programs">Programs</a></li>
              <li><a href="#donate">Donate</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Programs</h4>
            <ul className="footer-links">
              <li><a href="#healthcare">Healthcare Support</a></li>
              <li><a href="#education">Education Programs</a></li>
              <li><a href="#food">Food Security</a></li>
              <li><a href="#community">Community Outreach</a></li>
              <li><a href="#events">Events</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Contact Us</h4>
            <div className="contact-info">
              <p>📍 123 Community Street, City, State 12345</p>
              <p>📞 (555) 123-4567</p>
              <p>✉️ info@ngo.org</p>
              <p>🕒 Mon-Fri: 9AM-5PM</p>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <p>&copy; 2024 NGO. All rights reserved.</p>
            <div className="footer-bottom-links">
              <a href="#privacy">Privacy Policy</a>
              <a href="#terms">Terms of Service</a>
              <a href="#accessibility">Accessibility</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer; 