import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { FaBuilding, FaGlobe, FaUsers, FaStar, FaBriefcase, FaArrowLeft, FaCheckCircle, FaChevronRight } from 'react-icons/fa';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import './CompanyProfile.css';

const CompanyProfile = () => {
  const [searchParams] = useSearchParams();
  const companyId = searchParams.get('id');

  const [companies, setCompanies] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [companyJobs, setCompanyJobs] = useState([]);
  const [companyReviews, setCompanyReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('about');

  useEffect(() => {
    setLoading(true);
    Promise.all([
      axios.get('/data/companies.json'),
      axios.get('/data/jobs.json'),
      axios.get('/data/reviews.json')
    ]).then(([compRes, jobsRes, revRes]) => {
      setCompanies(compRes.data);
      
      if (companyId) {
        const foundComp = compRes.data.find(c => c.id === companyId);
        setSelectedCompany(foundComp);
        
        if (foundComp) {
          // Filter jobs
          const activeJobs = jobsRes.data.filter(j => j.companyId === companyId);
          setCompanyJobs(activeJobs);
          
          // Filter reviews
          const reviews = revRes.data.filter(r => r.companyId === companyId);
          setCompanyReviews(reviews);
        }
      } else {
        setSelectedCompany(null);
      }
      setLoading(false);
    }).catch(err => {
      console.error(err);
      setLoading(false);
    });
  }, [companyId]);

  if (loading) {
    return (
      <div className="company-profile-loading-page">
        <div className="spinner"></div>
        <p>Loading Company profiles...</p>
      </div>
    );
  }

  // View 1: Detailed Company Profile
  if (companyId && selectedCompany) {
    return (
      <div className="company-profile-page">
        {/* Cover Banner */}
        <section className={`company-cover-banner bg-gradient-to-r ${selectedCompany.coverGradient}`}>
          <div className="cover-overlay"></div>
          <div className="cover-content" data-aos="fade-up">
            <Link to="/companies" className="back-to-list-btn"><FaArrowLeft /> All Companies</Link>
            <div className="cover-brand-header">
              <div className={`company-logo-overlay bg-gradient-to-r ${selectedCompany.logoColor}`}>
                {selectedCompany.logoInitials}
              </div>
              <div className="cover-title-block">
                <h1>{selectedCompany.name}</h1>
                <p className="cover-subtitle">{selectedCompany.industry} &bull; {selectedCompany.employees} Employees</p>
              </div>
            </div>
          </div>
        </section>

        {/* Profiles Layout */}
        <div className="company-layout-container">
          {/* Main Info Tabs */}
          <main className="company-details-main glass-panel" data-aos="fade-right">
            <div className="tabs-header">
              <button 
                className={`tab-btn ${activeTab === 'about' ? 'active' : ''}`}
                onClick={() => setActiveTab('about')}
              >
                About
              </button>
              <button 
                className={`tab-btn ${activeTab === 'jobs' ? 'active' : ''}`}
                onClick={() => setActiveTab('jobs')}
              >
                Open Positions ({companyJobs.length})
              </button>
              <button 
                className={`tab-btn ${activeTab === 'reviews' ? 'active' : ''}`}
                onClick={() => setActiveTab('reviews')}
              >
                Reviews ({companyReviews.length})
              </button>
            </div>

            <div className="tab-body">
              {activeTab === 'about' && (
                <div className="tab-pane">
                  <h3>About {selectedCompany.name}</h3>
                  <p>{selectedCompany.about}</p>

                  <div className="benefits-pane">
                    <h3>Company Benefits & Culture</h3>
                    <div className="benefits-grid">
                      {selectedCompany.benefits.map((b, i) => (
                        <div key={i} className="benefit-item">
                          <FaCheckCircle className="check-bullet" />
                          <span>{b}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'jobs' && (
                <div className="tab-pane">
                  <h3>Active Job Openings</h3>
                  <div className="company-jobs-list">
                    {companyJobs.length > 0 ? (
                      companyJobs.map(job => (
                        <div key={job.id} className="comp-job-card glass-card">
                          <div className="comp-job-header">
                            <div>
                              <h4>{job.title}</h4>
                              <p className="job-meta">{job.location} &bull; {job.salary} &bull; {job.workMode}</p>
                            </div>
                            <Link to={`/job/${job.id}`} className="apply-btn-inline glow-button">View Job</Link>
                          </div>
                          <div className="skills-badge-inline">
                            {job.skills.slice(0, 3).map((skill, sIdx) => (
                              <span key={sIdx} className="pill-badge">{skill}</span>
                            ))}
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className="empty-p">No active openings right now. Check back soon!</p>
                    )}
                  </div>
                </div>
              )}

              {activeTab === 'reviews' && (
                <div className="tab-pane">
                  <h3>Employee Reviews</h3>
                  <div className="company-reviews-list">
                    {companyReviews.length > 0 ? (
                      companyReviews.map(rev => (
                        <div key={rev.id} className="review-card glass-panel">
                          <div className="review-header">
                            <div>
                              <h4>{rev.author}</h4>
                              <span className="review-date">{rev.date}</span>
                            </div>
                            <div className="review-stars">
                              {[...Array(rev.rating)].map((_, i) => (
                                <FaStar key={i} className="star-active" />
                              ))}
                              {[...Array(5 - rev.rating)].map((_, i) => (
                                <FaStar key={i} className="star-inactive" />
                              ))}
                            </div>
                          </div>
                          <p className="review-text">"{rev.text}"</p>
                        </div>
                      ))
                    ) : (
                      <p className="empty-p">No reviews posted for this company yet.</p>
                    )}
                  </div>
                </div>
              )}
            </div>
          </main>

          {/* Quick Specs Column */}
          <aside className="company-profile-sidebar" data-aos="fade-left">
            <div className="company-specs-widget glass-panel">
              <h3>Company Overview</h3>
              <div className="specs-list">
                <div className="spec-item">
                  <FaGlobe className="s-icon" />
                  <div>
                    <h4>Website</h4>
                    <a href={selectedCompany.website} target="_blank" rel="noopener noreferrer" className="spec-link">
                      {selectedCompany.website.replace('https://', '')}
                    </a>
                  </div>
                </div>
                <div className="spec-item">
                  <FaUsers className="s-icon" />
                  <div>
                    <h4>Company Size</h4>
                    <p>{selectedCompany.employees} employees</p>
                  </div>
                </div>
                <div className="spec-item">
                  <FaBuilding className="s-icon" />
                  <div>
                    <h4>Industry</h4>
                    <p>{selectedCompany.industry}</p>
                  </div>
                </div>
                <div className="spec-item">
                  <FaStar className="s-icon star-icon" />
                  <div>
                    <h4>Overall Rating</h4>
                    <p>{selectedCompany.rating} / 5.0</p>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    );
  }

  // View 2: Company Listings Directory (default if id is not in URL)
  return (
    <div className="company-profile-page">
      <section className="company-index-hero gradient-bg">
        <div className="hero-overlay"></div>
        <div className="hero-text-container" data-aos="fade-up">
          <h1>Explore Top Rated Companies</h1>
          <p>Discover company cultures, salaries, benefits, and find your dream workplace.</p>
        </div>
      </section>

      <section className="company-listings-grid-section">
        <div className="company-listings-container">
          <div className="listings-grid">
            {companies.map(comp => (
              <div key={comp.id} className="company-list-card glass-panel" data-aos="fade-up">
                <div className={`company-list-logo bg-gradient-to-r ${comp.logoColor}`}>
                  {comp.logoInitials}
                </div>
                <h3 className="company-name">{comp.name}</h3>
                <div className="company-rating-box">
                  <FaStar className="star-icon" />
                  <span>{comp.rating}</span>
                  <span className="reviews-count">({comp.reviewsCount} reviews)</span>
                </div>
                <p className="company-industry">{comp.industry}</p>
                <div className="company-metrics-summary">
                  <span><FaUsers /> {comp.employees}</span>
                  <span><FaBriefcase /> {comp.openPositions} Jobs</span>
                </div>
                <Link to={`/companies?id=${comp.id}`} className="glow-button view-company-btn">
                  View Profile <FaChevronRight className="chevron" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default CompanyProfile;
