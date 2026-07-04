import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { FaSearch, FaMapMarkerAlt, FaFilter, FaThLarge, FaList, FaBookmark, FaRegBookmark, FaCalendarAlt, FaDollarSign, FaUserTie } from 'react-icons/fa';
import axios from 'axios';
import SkeletonCard from '../components/SkeletonCard';
import { motion, AnimatePresence } from 'framer-motion';
import './Jobs.css';

const Jobs = () => {
  const [searchParams] = useSearchParams();
  const [jobs, setJobs] = useState([]);
  const [filteredJobs, setFilteredJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Layout and Pagination states
  const [viewMode, setViewMode] = useState('grid');
  const [currentPage, setCurrentPage] = useState(1);
  const jobsPerPage = 6;

  // Filter States
  const [searchTitle, setSearchTitle] = useState(searchParams.get('title') || '');
  const [searchLoc, setSearchLoc] = useState(searchParams.get('location') || '');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || '');
  const [selectedMode, setSelectedMode] = useState(searchParams.get('mode') || '');
  const [selectedExp, setSelectedExp] = useState('');
  const [selectedSalary, setSelectedSalary] = useState('');
  const [sortBy, setSortBy] = useState('latest');

  // Bookmarking System
  const [bookmarks, setBookmarks] = useState(() => {
    const saved = localStorage.getItem('bookmarks');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    setLoading(true);
    axios.get('/data/jobs.json')
      .then((res) => {
        setJobs(res.data);
        // Initial delay to show visual skeletons loader
        setTimeout(() => setLoading(false), 800);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  // Filter and Sort implementation
  useEffect(() => {
    let result = [...jobs];

    // Title search
    if (searchTitle) {
      result = result.filter(job => 
        job.title.toLowerCase().includes(searchTitle.toLowerCase()) || 
        job.skills.some(skill => skill.toLowerCase().includes(searchTitle.toLowerCase()))
      );
    }

    // Location search
    if (searchLoc) {
      result = result.filter(job => 
        job.location.toLowerCase().includes(searchLoc.toLowerCase())
      );
    }

    // Category Filter
    if (selectedCategory) {
      result = result.filter(job => job.category === selectedCategory);
    }

    // Work Mode Filter
    if (selectedMode) {
      result = result.filter(job => job.workMode === selectedMode);
    }

    // Experience Level Filter
    if (selectedExp) {
      result = result.filter(job => job.experienceLevel === selectedExp);
    }

    // Salary Filter
    if (selectedSalary) {
      if (selectedSalary === 'low') {
        result = result.filter(job => job.salaryMin < 80000);
      } else if (selectedSalary === 'mid') {
        result = result.filter(job => job.salaryMin >= 80000 && job.salaryMin <= 120000);
      } else if (selectedSalary === 'high') {
        result = result.filter(job => job.salaryMin > 120000);
      }
    }

    // Sorting
    if (sortBy === 'latest') {
      // Standard ordering in our JSON
    } else if (sortBy === 'highest-salary') {
      result.sort((a, b) => b.salaryMax - a.salaryMax);
    } else if (sortBy === 'popular') {
      // Mock popular sorting: ID-based shift
      result.sort((a, b) => a.id.localeCompare(b.id));
    }

    setFilteredJobs(result);
    setCurrentPage(1); // Reset page on filter changes
  }, [jobs, searchTitle, searchLoc, selectedCategory, selectedMode, selectedExp, selectedSalary, sortBy]);

  // Bookmarking Toggle Handler
  const toggleBookmark = (jobId) => {
    let updated;
    if (bookmarks.includes(jobId)) {
      updated = bookmarks.filter(id => id !== jobId);
    } else {
      updated = [...bookmarks, jobId];
    }
    setBookmarks(updated);
    localStorage.setItem('bookmarks', JSON.stringify(updated));
  };

  // Pagination Math
  const indexOfLastJob = currentPage * jobsPerPage;
  const indexOfFirstJob = indexOfLastJob - jobsPerPage;
  const currentJobs = filteredJobs.slice(indexOfFirstJob, indexOfLastJob);
  const totalPages = Math.ceil(filteredJobs.length / jobsPerPage);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 150, behavior: 'smooth' });
  };

  // Reset Filters
  const handleResetFilters = () => {
    setSearchTitle('');
    setSearchLoc('');
    setSelectedCategory('');
    setSelectedMode('');
    setSelectedExp('');
    setSelectedSalary('');
    setSortBy('latest');
  };

  return (
    <div className="jobs-page">
      {/* Search Banner */}
      <section className="jobs-hero gradient-bg">
        <div className="hero-overlay"></div>
        <div className="hero-text-container" data-aos="fade-up">
          <h1>Find Your Perfect Job Matches</h1>
          <p>Search over thousands of listings from top tier global startups and tech giants.</p>
        </div>
      </section>

      <div className="jobs-layout-container">
        {/* Sidebar Filters */}
        <aside className="filters-sidebar glass-panel" data-aos="fade-right">
          <div className="sidebar-header">
            <h3><FaFilter className="filter-icon" /> Filters</h3>
            <button className="reset-btn" onClick={handleResetFilters}>Reset All</button>
          </div>

          <div className="filter-group">
            <label>Job Category</label>
            <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}>
              <option value="">All Categories</option>
              <option value="IT">IT & Software</option>
              <option value="Marketing">Marketing</option>
              <option value="Finance">Finance</option>
              <option value="Healthcare">Healthcare</option>
              <option value="Design">Design & Creative</option>
              <option value="Sales">Sales</option>
              <option value="Engineering">Engineering</option>
            </select>
          </div>

          <div className="filter-group">
            <label>Work Mode</label>
            <div className="radio-group">
              <label className="radio-label">
                <input
                  type="radio"
                  name="workMode"
                  value=""
                  checked={selectedMode === ''}
                  onChange={() => setSelectedMode('')}
                />
                <span>All Modes</span>
              </label>
              <label className="radio-label">
                <input
                  type="radio"
                  name="workMode"
                  value="Remote"
                  checked={selectedMode === 'Remote'}
                  onChange={() => setSelectedMode('Remote')}
                />
                <span>Remote</span>
              </label>
              <label className="radio-label">
                <input
                  type="radio"
                  name="workMode"
                  value="Hybrid"
                  checked={selectedMode === 'Hybrid'}
                  onChange={() => setSelectedMode('Hybrid')}
                />
                <span>Hybrid</span>
              </label>
              <label className="radio-label">
                <input
                  type="radio"
                  name="workMode"
                  value="Onsite"
                  checked={selectedMode === 'Onsite'}
                  onChange={() => setSelectedMode('Onsite')}
                />
                <span>Onsite</span>
              </label>
            </div>
          </div>

          <div className="filter-group">
            <label>Experience Level</label>
            <select value={selectedExp} onChange={(e) => setSelectedExp(e.target.value)}>
              <option value="">All Experience Levels</option>
              <option value="Entry">Entry Level</option>
              <option value="Mid">Mid Level</option>
              <option value="Mid-Senior">Mid-Senior</option>
              <option value="Senior">Senior Level</option>
            </select>
          </div>

          <div className="filter-group">
            <label>Salary Range</label>
            <select value={selectedSalary} onChange={(e) => setSelectedSalary(e.target.value)}>
              <option value="">Any Salary</option>
              <option value="low">Under $80,000</option>
              <option value="mid">$80,000 - $120,000</option>
              <option value="high">Above $120,000</option>
            </select>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="jobs-main-content">
          {/* Top Search bar and Layout options */}
          <div className="jobs-header-actions glass-panel" data-aos="fade-down">
            <div className="search-bar-inline">
              <div className="search-box">
                <FaSearch className="s-icon" />
                <input
                  type="text"
                  placeholder="Search title, keywords or skills..."
                  value={searchTitle}
                  onChange={(e) => setSearchTitle(e.target.value)}
                />
              </div>
              <div className="search-divider-inline"></div>
              <div className="search-box">
                <FaMapMarkerAlt className="s-icon" />
                <input
                  type="text"
                  placeholder="Location..."
                  value={searchLoc}
                  onChange={(e) => setSearchLoc(e.target.value)}
                />
              </div>
            </div>

            <div className="header-controls">
              <div className="results-count">
                <span>{filteredJobs.length} Jobs Found</span>
              </div>
              
              <div className="sort-group">
                <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                  <option value="latest">Sort: Latest</option>
                  <option value="highest-salary">Sort: Highest Salary</option>
                  <option value="popular">Sort: Popular</option>
                </select>
              </div>

              <div className="layout-toggle-group">
                <button
                  className={`toggle-btn ${viewMode === 'grid' ? 'active' : ''}`}
                  onClick={() => setViewMode('grid')}
                  aria-label="Grid View"
                >
                  <FaThLarge />
                </button>
                <button
                  className={`toggle-btn ${viewMode === 'list' ? 'active' : ''}`}
                  onClick={() => setViewMode('list')}
                  aria-label="List View"
                >
                  <FaList />
                </button>
              </div>
            </div>
          </div>

          {/* Cards List Grid */}
          <div className={`jobs-listings-grid ${viewMode}`}>
            <AnimatePresence mode="popLayout">
              {loading ? (
                Array(jobsPerPage).fill(0).map((_, idx) => (
                  <motion.div
                    key={`skeleton-${idx}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <SkeletonCard viewMode={viewMode} />
                  </motion.div>
                ))
              ) : currentJobs.length > 0 ? (
                currentJobs.map((job) => (
                  <motion.div
                    layout
                    key={job.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                    className="job-card-wrapper"
                  >
                    <div className={`job-card glass-card ${viewMode}`}>
                      <div className="card-top">
                        <div className={`card-logo bg-gradient-to-r ${job.logoColor}`}>
                          {job.logoInitials}
                        </div>
                        <div className="card-title-block">
                          <Link to={`/job/${job.id}`} className="job-title-link">
                            <h3>{job.title}</h3>
                          </Link>
                          <Link to={`/companies?id=${job.companyId}`} className="company-name-link">
                            <span className="card-company">{job.companyName}</span>
                          </Link>
                        </div>
                        <button
                          className="bookmark-card-btn"
                          onClick={() => toggleBookmark(job.id)}
                          aria-label="Bookmark Job"
                        >
                          {bookmarks.includes(job.id) ? (
                            <FaBookmark className="bookmark-active" />
                          ) : (
                            <FaRegBookmark />
                          )}
                        </button>
                      </div>

                      <div className="card-info-metrics">
                        <span className="metric-badge"><FaDollarSign /> {job.salary}</span>
                        <span className="metric-badge"><FaUserTie /> {job.experience}</span>
                        <span className="metric-badge"><FaMapMarkerAlt /> {job.location}</span>
                        <span className="metric-badge mode-badge">{job.workMode}</span>
                      </div>

                      <p className="card-snippet">{job.description}</p>

                      <div className="card-tags">
                        {job.skills.slice(0, 3).map((skill, index) => (
                          <span key={index} className="pill-badge">{skill}</span>
                        ))}
                      </div>

                      <div className="card-footer">
                        <span className="card-posted-date"><FaCalendarAlt className="date-icon" /> {job.postedDate}</span>
                        <Link to={`/job/${job.id}`} className="glow-button apply-card-btn">Apply Now</Link>
                      </div>
                    </div>
                  </motion.div>
                ))
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="no-results-panel glass-panel"
                >
                  <h3>No Jobs Match Your Filters</h3>
                  <p>Try widening your search terms, removing filter requirements, or changing search locations.</p>
                  <button className="glow-button" onClick={handleResetFilters}>Clear All Filters</button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="pagination-bar" data-aos="fade-up">
              <button
                disabled={currentPage === 1}
                onClick={() => handlePageChange(currentPage - 1)}
                className="pag-btn"
              >
                Previous
              </button>
              
              {[...Array(totalPages)].map((_, i) => (
                <button
                  key={i}
                  onClick={() => handlePageChange(i + 1)}
                  className={`pag-number-btn ${currentPage === i + 1 ? 'active' : ''}`}
                >
                  {i + 1}
                </button>
              ))}

              <button
                disabled={currentPage === totalPages}
                onClick={() => handlePageChange(currentPage + 1)}
                className="pag-btn"
              >
                Next
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Jobs;
