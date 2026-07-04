import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaSun, FaMoon, FaBars, FaTimes, FaChevronDown, FaBriefcase } from 'react-icons/fa';
import { useTheme } from '../context/ThemeContext';
import { motion, AnimatePresence } from 'framer-motion';
import './Navbar.css';

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showDashboardDropdown, setShowDashboardDropdown] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Jobs', path: '/jobs' },
    { name: 'Companies', path: '/companies' },
    { name: 'Resume Builder', path: '/resume-builder' },
    { name: 'AI Match', path: '/ai-match' },
    { name: 'Salary Predictor', path: '/salary-predictor' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''} glass-panel`}>
      <div className="navbar-container">
        {/* Logo */}
        <Link to="/" className="navbar-logo">
          <FaBriefcase className="logo-icon" />
          <span>Job<span className="logo-gradient">Sphere</span></span>
        </Link>

        {/* Desktop Menu */}
        <ul className="nav-menu">
          {navItems.map((item) => (
            <li key={item.path} className="nav-item">
              <Link
                to={item.path}
                className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
              >
                {item.name}
              </Link>
            </li>
          ))}
          {/* Dashboard Dropdown */}
          <li 
            className="nav-item dropdown"
            onMouseEnter={() => setShowDashboardDropdown(true)}
            onMouseLeave={() => setShowDashboardDropdown(false)}
          >
            <span className={`nav-link ${location.pathname.includes('/dashboard') ? 'active' : ''}`}>
              Dashboards <FaChevronDown className={`arrow-icon ${showDashboardDropdown ? 'rotate' : ''}`} />
            </span>
            <AnimatePresence>
              {showDashboardDropdown && (
                <motion.ul 
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 15 }}
                  transition={{ duration: 0.2 }}
                  className="dropdown-menu glass-panel"
                >
                  <li>
                    <Link to="/dashboard/candidate" className="dropdown-link">Candidate Dashboard</Link>
                  </li>
                  <li>
                    <Link to="/dashboard/employer" className="dropdown-link">Employer Dashboard</Link>
                  </li>
                </motion.ul>
              )}
            </AnimatePresence>
          </li>
        </ul>

        {/* Action Buttons */}
        <div className="nav-actions">
          {/* Theme Toggle */}
          <button onClick={toggleTheme} className="theme-toggle" aria-label="Toggle Theme">
            {theme === 'dark' ? <FaSun className="sun" /> : <FaMoon className="moon" />}
          </button>
          
          <button className="btn-login">Login</button>
          <button className="glow-button btn-register">Register</button>
          
          {/* Mobile Menu Icon */}
          <button className="mobile-toggle" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle Menu">
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="mobile-sidebar glass-panel"
          >
            <ul className="mobile-menu">
              {navItems.map((item) => (
                <li key={item.path} className="mobile-item">
                  <Link to={item.path} className={`mobile-link ${location.pathname === item.path ? 'active' : ''}`}>
                    {item.name}
                  </Link>
                </li>
              ))}
              <li className="mobile-item separator">Dashboards</li>
              <li className="mobile-item">
                <Link to="/dashboard/candidate" className="mobile-link">Candidate Dashboard</Link>
              </li>
              <li className="mobile-item">
                <Link to="/dashboard/employer" className="mobile-link">Employer Dashboard</Link>
              </li>
              <li className="mobile-actions">
                <button className="mobile-btn btn-login">Login</button>
                <button className="glow-button mobile-btn btn-register">Register</button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
