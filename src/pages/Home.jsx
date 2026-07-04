import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FaSearch, FaMapMarkerAlt, FaUsers, FaBuilding, FaBriefcase, FaStar, 
         FaLaptopCode, FaBullhorn, FaCoins, FaHeartbeat, FaPalette, FaHandHoldingUsd, FaTools } from 'react-icons/fa';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import axios from 'axios';
import { motion } from 'framer-motion';

// Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

import './Home.css';

// Custom Animated Counter Hook
const AnimatedCounter = ({ endValue, suffix = "" }) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let start = 0;
    const duration = 2000; // 2 seconds
    const steps = duration / 16;
    const increment = Math.ceil(endValue / steps);
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= endValue) {
        setCount(endValue);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);
    return () => clearInterval(timer);
  }, [endValue]);
  
  return <span>{count.toLocaleString()}{suffix}</span>;
};

// Typewriter Text component
const TypewriterText = () => {
  const phrases = ["Find Your Dream Job", "Build Your Career", "Connect With Top Companies"];
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [reverse, setReverse] = useState(false);
  const [blink, setBlink] = useState(true);

  // Blinking cursor
  useEffect(() => {
    const cursorTimer = setInterval(() => {
      setBlink((prev) => !prev);
    }, 500);
    return () => clearInterval(cursorTimer);
  }, []);

  // Typing effect
  useEffect(() => {
    if (subIndex === phrases[index].length + 1 && !reverse) {
      setTimeout(() => setReverse(true), 1500); // Wait before backspacing
      return;
    }

    if (subIndex === 0 && reverse) {
      setReverse(false);
      setIndex((prev) => (prev + 1) % phrases.length);
      return;
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (reverse ? -1 : 1));
    }, reverse ? 50 : 100);

    return () => clearTimeout(timeout);
  }, [subIndex, reverse, index]);

  return (
    <span className="typewriter-text">
      {phrases[index].substring(0, subIndex)}
      <span className={`typewriter-cursor ${blink ? 'visible' : ''}`}>|</span>
    </span>
  );
};

const Home = () => {
  const navigate = useNavigate();
  const [searchTitle, setSearchTitle] = useState('');
  const [searchLocation, setSearchLocation] = useState('');
  const [companies, setCompanies] = useState([]);
  const [featuredJobs, setFeaturedJobs] = useState([]);

  useEffect(() => {
    // Fetch companies
    axios.get('/data/companies.json')
      .then(res => setCompanies(res.data.slice(0, 6)))
      .catch(err => console.error(err));

    // Fetch jobs for featured counts
    axios.get('/data/jobs.json')
      .then(res => setFeaturedJobs(res.data.slice(0, 3)))
      .catch(err => console.error(err));
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    navigate(`/jobs?title=${encodeURIComponent(searchTitle)}&location=${encodeURIComponent(searchLocation)}`);
  };

  const categories = [
    { name: 'IT & Software', count: '1,200+ Jobs', icon: <FaLaptopCode />, color: 'from-blue-500 to-indigo-600', val: 'IT' },
    { name: 'Marketing', count: '450+ Jobs', icon: <FaBullhorn />, color: 'from-pink-500 to-rose-600', val: 'Marketing' },
    { name: 'Finance', count: '320+ Jobs', icon: <FaCoins />, color: 'from-amber-500 to-orange-600', val: 'Finance' },
    { name: 'Healthcare', count: '540+ Jobs', icon: <FaHeartbeat />, color: 'from-teal-500 to-emerald-600', val: 'Healthcare' },
    { name: 'Design & Creative', count: '280+ Jobs', icon: <FaPalette />, color: 'from-purple-500 to-violet-600', val: 'Design' },
    { name: 'Sales', count: '610+ Jobs', icon: <FaHandHoldingUsd />, color: 'from-red-500 to-orange-600', val: 'Sales' },
    { name: 'Engineering', count: '390+ Jobs', icon: <FaTools />, color: 'from-cyan-500 to-blue-600', val: 'Engineering' }
  ];

  const testimonials = [
    {
      name: "Sophia Martinez",
      role: "React Engineer at TechVibe",
      review: "JobSphere matched my resume with a perfect remote developer opening! Within a week, I completed my technical interview and signed an offer.",
      rating: 5,
      img: "SM"
    },
    {
      name: "Marcus Aurelius",
      role: "UX Architect at PixelPerfect",
      review: "The Resume Builder and AI Match tool gave me actionable updates to my experience listing. Recruiters reached out within 48 hours.",
      rating: 5,
      img: "MA"
    },
    {
      name: "Elena Rostova",
      role: "Lead Analyst at Apex Capital",
      review: "Using the Salary Predictor let me benchmark my expectations properly. The dashboards are clear, and application tracking is transparent.",
      rating: 4,
      img: "ER"
    }
  ];

  return (
    <div className="home-page">
      {/* Floating background blobs */}
      <div className="blob-container">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
      </div>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content" data-aos="fade-up">
          <div className="badge-wrapper">
            <span className="premium-badge">✨ Next-Generation Job Board</span>
          </div>
          
          <h1 className="hero-heading">
            Your Ultimate Portal to <br />
            <TypewriterText />
          </h1>
          
          <p className="hero-description">
            Connect with verified industry leaders. Utilize advanced AI matching, dynamic salary calculators, and multi-step builders to secure your professional future.
          </p>

          {/* Search Bar Form */}
          <form className="hero-search-bar glass-panel" onSubmit={handleSearchSubmit}>
            <div className="search-input-group">
              <FaSearch className="input-icon" />
              <input
                type="text"
                placeholder="Job title, keywords, or skills..."
                value={searchTitle}
                onChange={(e) => setSearchTitle(e.target.value)}
              />
            </div>
            <div className="search-divider"></div>
            <div className="search-input-group">
              <FaMapMarkerAlt className="input-icon" />
              <input
                type="text"
                placeholder="City, state, or Remote..."
                value={searchLocation}
                onChange={(e) => setSearchLocation(e.target.value)}
              />
            </div>
            <button type="submit" className="glow-button search-btn">Find Jobs</button>
          </form>

          {/* Popular searches */}
          <div className="popular-tags">
            <span>Popular:</span>
            <Link to="/jobs?category=IT" className="tag-link">React</Link>
            <Link to="/jobs?mode=Remote" className="tag-link">Remote</Link>
            <Link to="/jobs?category=Design" className="tag-link">Figma</Link>
            <Link to="/jobs?category=Finance" className="tag-link">Analyst</Link>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="stats-section" data-aos="fade-up" data-aos-delay="100">
        <div className="stats-container glass-panel">
          <div className="stat-card">
            <div className="stat-icon-wrapper p-blue">
              <FaBriefcase />
            </div>
            <div className="stat-info">
              <h3><AnimatedCounter endValue={10000} suffix="+" /></h3>
              <p>Active Job Posts</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon-wrapper p-purple">
              <FaBuilding />
            </div>
            <div className="stat-info">
              <h3><AnimatedCounter endValue={500} suffix="+" /></h3>
              <p>Verified Companies</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon-wrapper p-cyan">
              <FaUsers />
            </div>
            <div className="stat-info">
              <h3><AnimatedCounter endValue={50000} suffix="+" /></h3>
              <p>Registered Candidates</p>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Categories Section */}
      <section className="categories-section" data-aos="fade-up">
        <div className="section-header">
          <span className="section-subtitle">Categories</span>
          <h2 className="section-title">Explore by Popular Category</h2>
          <div className="header-bar"></div>
        </div>
        
        <div className="categories-grid">
          {categories.map((cat, idx) => (
            <Link to={`/jobs?category=${cat.val}`} key={idx} className="category-card glass-card">
              <div className={`category-icon gradient-bg ${cat.color}`}>
                {cat.icon}
              </div>
              <h3 className="category-name">{cat.name}</h3>
              <p className="category-count">{cat.count}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Companies Section */}
      <section className="companies-section" data-aos="fade-up">
        <div className="section-header">
          <span className="section-subtitle">Top Employers</span>
          <h2 className="section-title">Featured Companies Hiring</h2>
          <div className="header-bar"></div>
        </div>

        <div className="swiper-outer-container">
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={30}
            slidesPerView={1}
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 }
            }}
            className="company-swiper"
          >
            {companies.map((comp) => (
              <SwiperSlide key={comp.id}>
                <div className="company-card glass-panel">
                  <div className={`company-logo bg-gradient-to-r ${comp.logoColor}`}>
                    {comp.logoInitials}
                  </div>
                  <h3 className="company-name">{comp.name}</h3>
                  <div className="company-rating">
                    <FaStar className="star-icon" />
                    <span>{comp.rating}</span>
                    <span className="reviews-count">({comp.reviewsCount} reviews)</span>
                  </div>
                  <p className="company-industry">{comp.industry}</p>
                  <p className="company-jobs-count">{comp.openPositions} Active Openings</p>
                  <Link to={`/companies?id=${comp.id}`} className="view-profile-btn">
                    View Profile
                  </Link>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section" data-aos="fade-up">
        <div className="section-header">
          <span className="section-subtitle">Success Stories</span>
          <h2 className="section-title">What Our Candidates Say</h2>
          <div className="header-bar"></div>
        </div>

        <div className="swiper-outer-container">
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={30}
            slidesPerView={1}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            breakpoints={{
              768: { slidesPerView: 2 }
            }}
            className="testimonial-swiper"
          >
            {testimonials.map((test, idx) => (
              <SwiperSlide key={idx}>
                <div className="testimonial-card glass-card">
                  <div className="testimonial-header">
                    <div className="candidate-avatar">
                      {test.img}
                    </div>
                    <div className="candidate-info">
                      <h4>{test.name}</h4>
                      <p>{test.role}</p>
                    </div>
                  </div>
                  <p className="testimonial-text">"{test.review}"</p>
                  <div className="stars">
                    {[...Array(test.rating)].map((_, i) => (
                      <FaStar key={i} className="star-gold" />
                    ))}
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section" data-aos="zoom-in">
        <div className="cta-box glass-panel">
          <div className="cta-content">
            <h2>Ready to Take the Next Step?</h2>
            <p>Create your profile now, customize your resume with AI matches, and apply to top companies.</p>
            <div className="cta-buttons">
              <Link to="/resume-builder" className="glow-button cta-btn">Start Your Career Journey</Link>
              <Link to="/jobs" className="cta-btn secondary">Browse All Jobs</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
