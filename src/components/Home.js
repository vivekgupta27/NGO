import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">
              Making a Difference in Our Community
            </h1>
            <p className="hero-subtitle">
              Join us in our mission to create positive change and help those in need. 
              Together, we can build a better future for everyone.
            </p>
            <div className="hero-buttons">
              <Link to="/volunteer" className="btn">
                Become a Volunteer
              </Link>
              <Link to="/about" className="btn btn-secondary">
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">What We Do</h2>
          <p className="section-subtitle">
            Our organization focuses on key areas to make the most impact
          </p>
          
          <div className="grid grid-3">
            <div className="card">
              <div className="feature-icon">🏥</div>
              <h3>Healthcare Support</h3>
              <p>
                Providing medical assistance and healthcare services to underserved communities, 
                ensuring everyone has access to basic healthcare needs.
              </p>
            </div>
            
            <div className="card">
              <div className="feature-icon">📚</div>
              <h3>Education Programs</h3>
              <p>
                Supporting educational initiatives and providing resources to help children 
                and adults access quality education and learning opportunities.
              </p>
            </div>
            
            <div className="card">
              <div className="feature-icon">🍽️</div>
              <h3>Food Security</h3>
              <p>
                Working to eliminate hunger by providing food assistance and supporting 
                sustainable food programs in local communities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="section impact-section">
        <div className="container">
          <h2 className="section-title">Our Impact</h2>
          <p className="section-subtitle">
            See the difference we've made together
          </p>
          
          <div className="grid grid-3">
            <div className="impact-card">
              <h3>10,000+</h3>
              <p>People Helped</p>
            </div>
            
            <div className="impact-card">
              <h3>500+</h3>
              <p>Active Volunteers</p>
            </div>
            
            <div className="impact-card">
              <h3>50+</h3>
              <p>Communities Served</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Make a Difference?</h2>
            <p>
              Join our team of dedicated volunteers and help us create positive change 
              in our community. Every contribution matters.
            </p>
            <Link to="/volunteer" className="btn">
              Join Us Today
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home; 