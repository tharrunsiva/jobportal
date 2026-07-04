import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FaMapMarkerAlt, FaDollarSign, FaUserTie, FaClock, FaBookmark, FaRegBookmark, 
         FaCheckCircle, FaChevronRight, FaBuilding, FaBriefcase, FaCalendarAlt } from 'react-icons/fa';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import axios from 'axios';
import { motion } from 'framer-motion';

// Swiper styles
import 'swiper/css';
import './JobDetails.css';

const JobDetails = () => {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [similarJobs, setSimilarJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('description');
  const [isApplied, setIsApplied] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);

  // Sync bookmark list from local storage
  const [bookmarks, setBookmarks] = useState(() => {
    const saved = localStorage.getItem('bookmarks');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    setLoading(true);
    // Fetch all jobs
    axios.get('/data/jobs.json')
      .then((res) => {
        const foundJob = res.data.find(j => j.id === id);
        setJob(foundJob);
        
        if (foundJob) {
          // Find similar jobs in the same category
          const similar = res.data.filter(j => j.category === foundJob.category && j.id !== foundJob.id);
          setSimilarJobs(similar);
          
          // Check bookmark status
          setIsBookmarked(bookmarks.includes(foundJob.id));

          // Check if applied from localStorage
          const appliedList = JSON.parse(localStorage.getItem('appliedJobs') || '[]');
          setIsApplied(appliedList.some(item => item.jobId === foundJob.id));
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [id, bookmarks]);

  const handleBookmarkToggle = () => {
    if (!job) return;
    let updated;
    if (isBookmarked) {
      updated = bookmarks.filter(bId => bId !== job.id);
      setIsBookmarked(false);
    } else {
      updated = [...bookmarks, job.id];
      setIsBookmarked(true);
    }
    setBookmarks(updated);
    localStorage.setItem('bookmarks', JSON.stringify(updated));
  };

  const handleApply = () => {
    if (!job || isApplied) return;
    
    // Save application to localStorage
    const appliedList = JSON.parse(localStorage.getItem('appliedJobs') || '[]');
    const newApplication = {
      id: `app-custom-${Date.now()}`,
      jobId: job.id,
      jobTitle: job.title,
      companyName: job.companyName,
      appliedDate: new Date().toISOString().split('T')[0],
      status: "Applied"
    };
    
    localStorage.setItem('appliedJobs', JSON.stringify([...appliedList, newApplication]));
    setIsApplied(true);
  };

  if (loading) {
    return (
      <div className="job-details-loading-page">
        <div className="spinner"></div>
        <p>Loading Job details...</p>
      </div>
    );
  }

  if (!job) {
    return (
      <div className="job-not-found-page">
        <h2>Job Posting Not Found</h2>
        <p>The job posting you are looking for may have expired or been removed.</p>
        <Link to="/jobs" className="glow-button">Back to Jobs List</Link>
      </div>
    );
  }

  return (
    <div className="job-details-page">
      {/* Cover Banner */}
      <section className="job-details-banner bg-gradient-to-r from-slate-900 via-indigo-950 to-purple-950">
        <div className="banner-overlay"></div>
        <div className="banner-content" data-aos="fade-up">
          <div className="banner-company-logo bg-gradient-to-r from-blue-600 to-cyan-500">
            {job.logoInitials}
          </div>
          <div className="banner-title-block">
            <span className="banner-company-name">{job.companyName}</span>
            <h1>{job.title}</h1>
            <div className="banner-meta-items">
              <span><FaMapMarkerAlt /> {job.location}</span>
              <span><FaClock /> {job.jobType}</span>
              <span><FaCalendarAlt /> Posted {job.postedDate}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Container */}
      <div className="job-details-container">
        {/* Left Side: Tabs & Details */}
        <main className="job-details-main glass-panel" data-aos="fade-right">
          {/* Tabs header */}
          <div className="tabs-header">
            {['description', 'responsibilities', 'requirements', 'benefits'].map((tab) => (
              <button
                key={tab}
                className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          {/* Tab contents */}
          <div className="tab-body">
            {activeTab === 'description' && (
              <div className="tab-pane">
                <h3>Job Description</h3>
                <p>{job.description}</p>
                <div className="skills-pane">
                  <h4>Required Skills</h4>
                  <div className="skills-badges-list">
                    {job.skills.map((skill, index) => (
                      <span key={index} className="skill-pill">{skill}</span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'responsibilities' && (
              <div className="tab-pane">
                <h3>Core Responsibilities</h3>
                <ul className="details-list">
                  {job.responsibilities.map((resp, index) => (
                    <li key={index}><FaCheckCircle className="check-bullet" /> {resp}</li>
                  ))}
                </ul>
              </div>
            )}

            {activeTab === 'requirements' && (
              <div className="tab-pane">
                <h3>Experience & Requirements</h3>
                <ul className="details-list">
                  {job.requirements.map((req, index) => (
                    <li key={index}><FaCheckCircle className="check-bullet" /> {req}</li>
                  ))}
                </ul>
              </div>
            )}

            {activeTab === 'benefits' && (
              <div className="tab-pane">
                <h3>Benefits & Compensation</h3>
                <ul className="details-list">
                  {job.benefits.map((benefit, index) => (
                    <li key={index}><FaCheckCircle className="check-bullet" /> {benefit}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </main>

        {/* Right Side: Quick Action widget */}
        <aside className="job-details-sidebar" data-aos="fade-left">
          <div className="action-widget glass-panel">
            <h3>Job Overview</h3>
            
            <div className="overview-list">
              <div className="overview-item">
                <FaDollarSign className="o-icon" />
                <div>
                  <h4>Offered Salary</h4>
                  <p>{job.salary}</p>
                </div>
              </div>
              <div className="overview-item">
                <FaUserTie className="o-icon" />
                <div>
                  <h4>Experience Level</h4>
                  <p>{job.experience}</p>
                </div>
              </div>
              <div className="overview-item">
                <FaBuilding className="o-icon" />
                <div>
                  <h4>Industry</h4>
                  <p>{job.category}</p>
                </div>
              </div>
              <div className="overview-item">
                <FaBriefcase className="o-icon" />
                <div>
                  <h4>Work Mode</h4>
                  <p>{job.workMode}</p>
                </div>
              </div>
            </div>

            <div className="widget-actions">
              <button 
                onClick={handleApply} 
                className={`glow-button apply-btn ${isApplied ? 'applied' : ''}`}
                disabled={isApplied}
              >
                {isApplied ? 'Applied Successfully' : 'Apply For Job'}
              </button>
              <button onClick={handleBookmarkToggle} className="bookmark-btn" aria-label="Bookmark Job">
                {isBookmarked ? (
                  <><FaBookmark className="bookmark-active" /> <span>Bookmarked</span></>
                ) : (
                  <><FaRegBookmark /> <span>Bookmark Job</span></>
                )}
              </button>
            </div>
          </div>
        </aside>
      </div>

      {/* Similar Jobs Section */}
      {similarJobs.length > 0 && (
        <section className="similar-jobs-section" data-aos="fade-up">
          <div className="section-header">
            <span className="section-subtitle">Recommended</span>
            <h2 className="section-title">Similar Open Postings</h2>
            <div className="header-bar"></div>
          </div>

          <div className="swiper-outer-container">
            <Swiper
              modules={[Autoplay]}
              spaceBetween={25}
              slidesPerView={1}
              autoplay={{ delay: 4000, disableOnInteraction: false }}
              breakpoints={{
                640: { slidesPerView: 2 },
                1024: { slidesPerView: 3 }
              }}
              className="similar-swiper"
            >
              {similarJobs.map((simJob) => (
                <SwiperSlide key={simJob.id}>
                  <div className="similar-job-card glass-panel">
                    <div className="sim-header">
                      <div className={`sim-logo bg-gradient-to-r ${simJob.logoColor}`}>
                        {simJob.logoInitials}
                      </div>
                      <div>
                        <Link to={`/job/${simJob.id}`} className="sim-title-link">
                          <h4>{simJob.title}</h4>
                        </Link>
                        <p className="sim-company">{simJob.companyName}</p>
                      </div>
                    </div>
                    <div className="sim-meta">
                      <span>{simJob.location}</span>
                      <span>{simJob.salary}</span>
                    </div>
                    <div className="sim-footer">
                      <span className="sim-mode">{simJob.workMode}</span>
                      <Link to={`/job/${simJob.id}`} className="view-link">
                        Details <FaChevronRight className="arrow" />
                      </Link>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </section>
      )}
    </div>
  );
};

export default JobDetails;
