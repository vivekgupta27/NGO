import React from 'react';
import { Link } from 'react-router-dom';
import './About.css';

const About = () => {
  return (
    <div className="about">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="container">
          <div className="about-hero-content">
            <h1 className="about-hero-title">About Our Organization</h1>
            <p className="about-hero-subtitle">
              Dedicated to creating positive change and building stronger communities 
              through compassion, collaboration, and commitment.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="section">
        <div className="container">
          <div className="grid grid-2">
            <div className="mission-card">
              <div className="mission-icon">🎯</div>
              <h2>Our Mission</h2>
              <p>
                To empower communities by providing essential services, fostering 
                sustainable development, and creating opportunities for individuals 
                to reach their full potential. We believe in the power of collective 
                action to address social challenges and build a more equitable society.
              </p>
            </div>
            
            <div className="vision-card">
              <div className="vision-icon">🌟</div>
              <h2>Our Vision</h2>
              <p>
                A world where every individual has access to basic needs, quality 
                education, and healthcare. We envision communities that are resilient, 
                inclusive, and thriving, where no one is left behind and everyone 
                has the opportunity to contribute to society.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section values-section">
        <div className="container">
          <h2 className="section-title">Our Core Values</h2>
          <p className="section-subtitle">
            The principles that guide everything we do
          </p>
          
          <div className="grid grid-3">
            <div className="value-card">
              <div className="value-icon">🤝</div>
              <h3>Compassion</h3>
              <p>
                We approach every interaction with empathy and understanding, 
                recognizing the dignity and worth of every individual we serve.
              </p>
            </div>
            
            <div className="value-card">
              <div className="value-icon">🔗</div>
              <h3>Collaboration</h3>
              <p>
                We believe in the power of partnerships and work closely with 
                communities, organizations, and individuals to achieve our goals.
              </p>
            </div>
            
            <div className="value-card">
              <div className="value-icon">⚖️</div>
              <h3>Equity</h3>
              <p>
                We are committed to fairness and justice, ensuring that our 
                services reach those who need them most, regardless of background.
              </p>
            </div>
            
            <div className="value-card">
              <div className="value-icon">🌱</div>
              <h3>Sustainability</h3>
              <p>
                We create lasting impact through sustainable solutions that 
                benefit current and future generations.
              </p>
            </div>
            
            <div className="value-card">
              <div className="value-icon">🎯</div>
              <h3>Excellence</h3>
              <p>
                We strive for the highest standards in all our programs and 
                services, continuously improving and innovating.
              </p>
            </div>
            
            <div className="value-card">
              <div className="value-icon">🔍</div>
              <h3>Transparency</h3>
              <p>
                We maintain open communication and accountability in all our 
                operations, building trust with our stakeholders.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* History Section */}
      <section className="section">
        <div className="container">
          <div className="history-content">
            <h2 className="section-title">Our Story</h2>
            <div className="timeline">
              <div className="timeline-item">
                <div className="timeline-year">2015</div>
                <div className="timeline-content">
                  <h3>Foundation</h3>
                  <p>
                    Our organization was founded by a group of passionate individuals 
                    who recognized the need for community-based solutions to address 
                    local challenges.
                  </p>
                </div>
              </div>
              
              <div className="timeline-item">
                <div className="timeline-year">2017</div>
                <div className="timeline-content">
                  <h3>First Programs</h3>
                  <p>
                    We launched our first community programs, focusing on education 
                    and healthcare support for underserved populations.
                  </p>
                </div>
              </div>
              
              <div className="timeline-item">
                <div className="timeline-year">2020</div>
                <div className="timeline-content">
                  <h3>Expansion</h3>
                  <p>
                    We expanded our reach to serve over 50 communities and 
                    established partnerships with local organizations.
                  </p>
                </div>
              </div>
              
              <div className="timeline-item">
                <div className="timeline-year">2023</div>
                <div className="timeline-content">
                  <h3>Innovation</h3>
                  <p>
                    We introduced new technology-driven solutions and sustainable 
                    development programs to enhance our impact.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section team-section">
        <div className="container">
          <h2 className="section-title">Our Leadership Team</h2>
          <p className="section-subtitle">
            Meet the dedicated individuals who guide our organization
          </p>
          
          <div className="grid grid-3">
            <div className="team-card">
              <div className="team-avatar">👨‍💼</div>
              <h3>John Smith</h3>
              <p className="team-role">Executive Director</p>
              <p>
                With over 15 years of experience in nonprofit management, 
                John leads our organization with vision and dedication.
              </p>
            </div>
            
            <div className="team-card">
              <div className="team-avatar">👩‍💼</div>
              <h3>Sarah Johnson</h3>
              <p className="team-role">Program Director</p>
              <p>
                Sarah oversees our community programs and ensures we deliver 
                high-quality services to those in need.
              </p>
            </div>
            
            <div className="team-card">
              <div className="team-avatar">👨‍💻</div>
              <h3>Michael Chen</h3>
              <p className="team-role">Operations Manager</p>
              <p>
                Michael manages our day-to-day operations and coordinates 
                with our network of volunteers and partners.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section about-cta">
        <div className="container">
          <div className="about-cta-content">
            <h2>Join Our Mission</h2>
            <p>
              Whether you want to volunteer, donate, or partner with us, 
              there are many ways to get involved and make a difference.
            </p>
            <div className="about-cta-buttons">
              <Link to="/volunteer" className="btn">
                Become a Volunteer
              </Link>
              <Link to="/" className="btn btn-secondary">
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About; 