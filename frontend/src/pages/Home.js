import { useState } from 'react';
import { Link } from 'react-router-dom';

function Home() {
  const [version, setVersion] = useState(() => localStorage.getItem('version') || 'vulnerable');

  const handleVersionChange = (e) => {
    setVersion(e.target.value);
    localStorage.setItem('version', e.target.value);
  };

  return (
    <div className="landing-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              <span className="hero-icon">🔒</span>
              Login Checker System
            </h1>
            <p className="hero-subtitle">
              Mastering Cybersecurity: SQL Injection Vulnerabilities & Secure Coding Practices
            </p>
            <div className="hero-badges">
              <span className="badge educational">Educational Tool</span>
              <span className="badge siwes">SIWES Project</span>
            </div>
          </div>
          <div className="hero-visual">
            <div className="security-shield">
              <div className="shield-icon">🛡️</div>
              <div className="shield-text">Secure & Vulnerable Demos</div>
            </div>
          </div>
        </div>
      </section>

      {/* Version Selection */}
      <section className="version-section">
        <div className="container">
          <h2 className="section-title">Choose Your Learning Path</h2>
          <p className="section-subtitle">
            Select the backend version to explore different security implementations
          </p>

          <div className="version-selector">
            <div className="version-toggle">
              <input
                type="radio"
                id="vulnerable"
                name="version"
                value="vulnerable"
                checked={version === 'vulnerable'}
                onChange={handleVersionChange}
              />
              <label htmlFor="vulnerable" className="version-option vulnerable">
                <div className="version-header">
                  <span className="version-icon">⚠️</span>
                  <h3>Vulnerable Version</h3>
                </div>
                <p>Demonstrate SQL injection attacks and insecure practices</p>
                <div className="version-features">
                  <span className="feature">Raw SQL Queries</span>
                  <span className="feature">Plain Text Passwords</span>
                  <span className="feature">No Validation</span>
                </div>
              </label>

              <input
                type="radio"
                id="secure"
                name="version"
                value="secure"
                checked={version === 'secure'}
                onChange={handleVersionChange}
              />
              <label htmlFor="secure" className="version-option secure">
                <div className="version-header">
                  <span className="version-icon">🔐</span>
                  <h3>Secure Version</h3>
                </div>
                <p>Experience industry-standard security implementations</p>
                <div className="version-features">
                  <span className="feature">Prepared Statements</span>
                  <span className="feature">Bcrypt Hashing</span>
                  <span className="feature">IDS Protection</span>
                </div>
              </label>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <h2 className="section-title">What You'll Learn</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🎯</div>
              <h3>SQL Injection Attacks</h3>
              <p>Understand how malicious SQL can compromise your database</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🛡️</div>
              <h3>Defense Strategies</h3>
              <p>Learn proper input validation and parameterized queries</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔍</div>
              <h3>Intrusion Detection</h3>
              <p>Explore how IDS systems monitor and log suspicious activities</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📊</div>
              <h3>Real-time Monitoring</h3>
              <p>Observe attack patterns and system responses in real-time</p>
            </div>
          </div>
        </div>
      </section>

      {/* Actions Section */}
      <section className="actions-section">
        <div className="container">
          <h2 className="section-title">Start Your Security Journey</h2>
          <div className="action-buttons">
            <Link to="/register" state={{ role: 'admin' }} className="action-btn primary">
              <span className="btn-icon">👑</span>
              Register as Admin
            </Link>
            <Link to="/register" state={{ role: 'staff' }} className="action-btn secondary">
              <span className="btn-icon">👤</span>
              Register as Staff
            </Link>
            <Link to="/login/admin" className="action-btn outline">
              <span className="btn-icon">🔑</span>
              Admin Login
            </Link>
            <Link to="/login/staff" className="action-btn outline">
              <span className="btn-icon">🔓</span>
              Staff Login
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-logo">
              <span className="footer-icon">🎓</span>
              <span>SIWES Cybersecurity Project</span>
            </div>
            <div className="footer-links">
              <span>SQL Injection Demonstration Tool</span>
              <span>•</span>
              <span>Educational Purpose Only</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Home;