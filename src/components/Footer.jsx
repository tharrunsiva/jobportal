import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaLinkedin, FaFacebook, FaTwitter, FaGithub, FaPaperPlane, FaBriefcase } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  return (
    <footer className="footer glass-panel">
      <div className="footer-top">
        <div className="footer-newsletter">
          <h3 className="newsletter-title">Subscribe to our newsletter</h3>
          <p className="newsletter-desc">Get the latest job notifications, career advice, and industry trends sent straight to your inbox.</p>
          <form className="newsletter-form" onSubmit={handleSubscribe}>
            <input
              type="email"
              placeholder="Enter your email address"
              className="newsletter-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit" className="glow-button newsletter-btn">
              {subscribed ? 'Subscribed!' : <><FaPaperPlane /> <span>Subscribe</span></>}
            </button>
          </form>
        </div>
      </div>

      <div className="footer-grid">
        {/* Brand Info */}
        <div className="footer-col brand-col">
          <Link to="/" className="footer-logo">
            <FaBriefcase className="logo-icon" />
            <span>Job<span className="logo-gradient">Sphere</span></span>
          </Link>
          <p className="brand-text">
            Connecting dreamers with builders. Explore thousands of active job listings and AI-assisted matching utilities to advance your career.
          </p>
          <div className="social-links">
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="LinkedIn">
              <FaLinkedin />
            </a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="GitHub">
              <FaGithub />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Twitter">
              <FaTwitter />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Facebook">
              <FaFacebook />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-col">
          <h4 className="footer-heading">For Candidates</h4>
          <ul className="footer-links">
            <li><Link to="/jobs">Search Jobs</Link></li>
            <li><Link to="/resume-builder">Resume Builder</Link></li>
            <li><Link to="/ai-match">AI Resume Matcher</Link></li>
            <li><Link to="/salary-predictor">Salary Predictor</Link></li>
            <li><Link to="/dashboard/candidate">Candidate Dashboard</Link></li>
          </ul>
        </div>

        {/* For Employers */}
        <div className="footer-col">
          <h4 className="footer-heading">For Employers</h4>
          <ul className="footer-links">
            <li><Link to="/dashboard/employer">Post a Job</Link></li>
            <li><Link to="/companies">Employer Profiles</Link></li>
            <li><Link to="/dashboard/employer">Applicant Tracking</Link></li>
            <li><Link to="/jobs">Talent Search</Link></li>
            <li><Link to="/contact">Help Center</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="footer-col">
          <h4 className="footer-heading">Get in Touch</h4>
          <ul className="footer-contact-info">
            <li>
              <span>Email:</span> contact@jobsphere.com
            </li>
            <li>
              <span>Phone:</span> +1 (555) 345-6789
            </li>
            <li>
              <span>Location:</span> 100 Innovation Way, Suite 400, San Francisco, CA
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p className="copyright">&copy; {new Date().getFullYear()} JobSphere. All rights reserved. Created for premium portfolios.</p>
        <div className="bottom-links">
          <a href="#privacy">Privacy Policy</a>
          <a href="#terms">Terms of Service</a>
          <a href="#cookies">Cookie Policy</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
