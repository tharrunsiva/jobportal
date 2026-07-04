import React, { useState, useEffect } from 'react';
import { FaUser, FaBriefcase, FaBookmark, FaBell, FaCog, FaCheckCircle, FaTimesCircle, FaHourglassHalf, FaCalendarAlt, FaEdit, FaChevronRight } from 'react-icons/fa';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, ArcElement } from 'chart.js';
import { Line, Pie } from 'react-chartjs-2';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import './CandidateDashboard.css';

// Register ChartJS components
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, ArcElement);

const CandidateDashboard = () => {
  const [activeSection, setActiveSection] = useState('dashboard');
  const [candidate, setCandidate] = useState(null);
  const [allJobs, setAllJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  // Sync state for saved/applied lists
  const [savedJobs, setSavedJobs] = useState([]);
  const [appliedJobs, setAppliedJobs] = useState([]);
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    setLoading(true);
    
    // Load local storage states first if any exist
    const localApplied = JSON.parse(localStorage.getItem('appliedJobs') || '[]');
    const localBookmarks = JSON.parse(localStorage.getItem('bookmarks') || '[]');

    Promise.all([
      axios.get('/data/users.json'),
      axios.get('/data/jobs.json')
    ]).then(([usersRes, jobsRes]) => {
      const user = usersRes.data.candidate;
      setCandidate(user);
      setAllJobs(jobsRes.data);

      // Merge local storage applied with mock initial applied
      const initialApplied = user.appliedJobs;
      const mergedApplied = [...localApplied];
      
      // Keep initial mock ones if not already present
      initialApplied.forEach(mockApp => {
        if (!mergedApplied.some(a => a.jobId === mockApp.jobId)) {
          mergedApplied.push(mockApp);
        }
      });
      setAppliedJobs(mergedApplied);
      localStorage.setItem('appliedJobs', JSON.stringify(mergedApplied));

      // Merge bookmarks
      const mergedBookmarks = [...new Set([...localBookmarks, ...user.savedJobIds])];
      setSavedJobs(mergedBookmarks);
      localStorage.setItem('bookmarks', JSON.stringify(mergedBookmarks));

      // Set notifications
      setNotifications(user.notifications);
      setLoading(false);
    }).catch(err => {
      console.error(err);
      setLoading(false);
    });
  }, []);

  if (loading || !candidate) {
    return (
      <div className="dashboard-loading-page">
        <div className="spinner"></div>
        <p>Loading Dashboard...</p>
      </div>
    );
  }

  // Calculate status counts for pie chart
  const statusCounts = appliedJobs.reduce((acc, curr) => {
    acc[curr.status] = (acc[curr.status] || 0) + 1;
    return acc;
  }, { "Applied": 0, "Shortlisted": 0, "Interviewing": 0, "Rejected": 0 });

  // Chart configurations
  const pieData = {
    labels: ['Applied', 'Shortlisted', 'Interviewing', 'Rejected'],
    datasets: [{
      data: [
        statusCounts["Applied"],
        statusCounts["Shortlisted"],
        statusCounts["Interviewing"],
        statusCounts["Rejected"]
      ],
      backgroundColor: ['#4F46E5', '#10B981', '#06B6D4', '#EF4444'],
      borderColor: ['rgba(255, 255, 255, 0.1)'],
      borderWidth: 1,
    }],
  };

  const lineData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [{
      label: 'Monthly Applications',
      data: [1, 2, 4, 3, 5, appliedJobs.length],
      borderColor: '#7C3AED',
      backgroundColor: 'rgba(124, 58, 237, 0.1)',
      tension: 0.4,
      fill: true
    }]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: {
          color: '#94A3B8'
        }
      }
    },
    scales: {
      y: {
        grid: { color: 'rgba(255, 255, 255, 0.05)' },
        ticks: { color: '#94A3B8' }
      },
      x: {
        grid: { color: 'rgba(255, 255, 255, 0.05)' },
        ticks: { color: '#94A3B8' }
      }
    }
  };

  // Custom SVG completion circle
  const radius = 45;
  const stroke = 6;
  const normalizedRadius = radius - stroke * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (candidate.completionRate / 100) * circumference;

  const markAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, unread: false })));
  };

  return (
    <div className="dashboard-page">
      <div className="dashboard-layout">
        {/* Sidebar Nav */}
        <aside className="dashboard-sidebar glass-panel">
          <div className="user-profile-widget">
            <div className={`user-avatar bg-gradient-to-r ${candidate.avatarColor}`}>
              {candidate.avatar}
            </div>
            <h3>{candidate.name}</h3>
            <p>{candidate.title}</p>
          </div>

          <nav className="sidebar-nav">
            <button 
              className={`nav-item-btn ${activeSection === 'dashboard' ? 'active' : ''}`}
              onClick={() => setActiveSection('dashboard')}
            >
              <FaBriefcase className="icon" /> Dashboard
            </button>
            <button 
              className={`nav-item-btn ${activeSection === 'profile' ? 'active' : ''}`}
              onClick={() => setActiveSection('profile')}
            >
              <FaUser className="icon" /> Profile
            </button>
            <button 
              className={`nav-item-btn ${activeSection === 'saved' ? 'active' : ''}`}
              onClick={() => setActiveSection('saved')}
            >
              <FaBookmark className="icon" /> Saved Jobs
            </button>
            <button 
              className={`nav-item-btn ${activeSection === 'applied' ? 'active' : ''}`}
              onClick={() => setActiveSection('applied')}
            >
              <FaCheckCircle className="icon" /> Applied Jobs
            </button>
            <button 
              className={`nav-item-btn ${activeSection === 'notifications' ? 'active' : ''}`}
              onClick={() => setActiveSection('notifications')}
            >
              <FaBell className="icon" /> Notifications
              {notifications.some(n => n.unread) && <span className="unread-dot"></span>}
            </button>
          </nav>
        </aside>

        {/* Dashboard Sections Content */}
        <main className="dashboard-content">
          <AnimatePresence mode="wait">
            {activeSection === 'dashboard' && (
              <motion.div
                key="dashboard"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="section-view"
              >
                {/* Metric Cards Row */}
                <div className="metrics-row">
                  <div className="metric-card glass-panel">
                    <div className="m-icon-box blue"><FaBriefcase /></div>
                    <div className="m-text">
                      <h3>{appliedJobs.length}</h3>
                      <p>Applied Jobs</p>
                    </div>
                  </div>
                  <div className="metric-card glass-panel">
                    <div className="m-icon-box purple"><FaBookmark /></div>
                    <div className="m-text">
                      <h3>{savedJobs.length}</h3>
                      <p>Saved Jobs</p>
                    </div>
                  </div>
                  <div className="metric-card glass-panel">
                    <div className="m-icon-box cyan"><FaCalendarAlt /></div>
                    <div className="m-text">
                      <h3>{candidate.dashboardStats.interviewsCount}</h3>
                      <p>Interviews</p>
                    </div>
                  </div>
                  <div className="metric-card glass-panel flex-row">
                    <div className="progress-circle-svg">
                      <svg height={radius * 2} width={radius * 2}>
                        <circle
                          stroke="var(--border-input)"
                          fill="transparent"
                          strokeWidth={stroke}
                          r={normalizedRadius}
                          cx={radius}
                          cy={radius}
                        />
                        <circle
                          stroke="var(--color-primary)"
                          fill="transparent"
                          strokeWidth={stroke}
                          strokeDasharray={circumference + ' ' + circumference}
                          style={{ strokeDashoffset }}
                          strokeLinecap="round"
                          r={normalizedRadius}
                          cx={radius}
                          cy={radius}
                        />
                      </svg>
                      <span className="percent-text">{candidate.completionRate}%</span>
                    </div>
                    <div className="m-text">
                      <h3>Profile</h3>
                      <p>Completion</p>
                    </div>
                  </div>
                </div>

                {/* Charts Area */}
                <div className="charts-grid">
                  <div className="chart-wrapper glass-panel">
                    <h3>Application Status</h3>
                    <div className="canvas-container">
                      <Pie data={pieData} options={{ responsive: true, maintainAspectRatio: false }} />
                    </div>
                  </div>
                  <div className="chart-wrapper glass-panel">
                    <h3>Monthly applications</h3>
                    <div className="canvas-container">
                      <Line data={lineData} options={chartOptions} />
                    </div>
                  </div>
                </div>

                {/* Recent Activities Timeline */}
                <div className="activities-widget glass-panel">
                  <h3>Recent Activity</h3>
                  <div className="activities-timeline">
                    {candidate.recentActivities.map((act) => (
                      <div key={act.id} className="timeline-item">
                        <div className="timeline-dot"></div>
                        <div className="timeline-content">
                          <p>{act.message}</p>
                          <span>{act.time}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {activeSection === 'profile' && (
              <motion.div
                key="profile"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="section-view glass-panel padding-box"
              >
                <div className="profile-header-edit">
                  <h2>My Professional Profile</h2>
                  <button className="glow-button btn-edit-profile"><FaEdit /> Edit Profile</button>
                </div>
                
                <div className="profile-bio-box">
                  <h3>About Me</h3>
                  <p>{candidate.bio}</p>
                </div>

                <div className="profile-skills-box">
                  <h3>Featured Skills</h3>
                  <div className="skills-badges">
                    {candidate.skills.map((skill, i) => (
                      <span key={i} className="skill-tag">{skill}</span>
                    ))}
                  </div>
                </div>

                <div className="profile-experience-timeline">
                  <h3>Work History</h3>
                  {candidate.experience.map((exp, i) => (
                    <div key={i} className="exp-timeline-card">
                      <div className="exp-left">
                        <h4>{exp.role}</h4>
                        <h5>{exp.company}</h5>
                        <span>{exp.duration}</span>
                      </div>
                      <div className="exp-right">
                        <p>{exp.details}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeSection === 'saved' && (
              <motion.div
                key="saved"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="section-view"
              >
                <h2>Saved Job Postings ({savedJobs.length})</h2>
                <div className="dashboard-jobs-list">
                  {savedJobs.length > 0 ? (
                    allJobs
                      .filter(job => savedJobs.includes(job.id))
                      .map(job => (
                        <div key={job.id} className="dashboard-job-card glass-panel">
                          <div className="card-left">
                            <div className={`logo-initials-dash bg-gradient-to-r ${job.logoColor}`}>
                              {job.logoInitials}
                            </div>
                            <div>
                              <h4>{job.title}</h4>
                              <p>{job.companyName} &bull; {job.location}</p>
                            </div>
                          </div>
                          <div className="card-right">
                            <span className="mode">{job.workMode}</span>
                            <Link to={`/job/${job.id}`} className="view-detail-dash">
                              View Details <FaChevronRight />
                            </Link>
                          </div>
                        </div>
                      ))
                  ) : (
                    <div className="empty-state glass-panel">
                      <p>You haven't bookmarked any job postings yet.</p>
                      <Link to="/jobs" className="glow-button">Search Jobs</Link>
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {activeSection === 'applied' && (
              <motion.div
                key="applied"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="section-view glass-panel padding-box"
              >
                <h2>My Applications ({appliedJobs.length})</h2>
                
                <div className="table-responsive">
                  <table className="dashboard-table">
                    <thead>
                      <tr>
                        <th>Job Title</th>
                        <th>Company</th>
                        <th>Applied Date</th>
                        <th>Status</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {appliedJobs.map(app => (
                        <tr key={app.id}>
                          <td className="bold">{app.jobTitle}</td>
                          <td>{app.companyName}</td>
                          <td>{app.appliedDate}</td>
                          <td>
                            <span className={`status-badge ${app.status.toLowerCase()}`}>
                              {app.status === 'Shortlisted' && <FaCheckCircle className="badge-ico" />}
                              {app.status === 'Interviewing' && <FaCalendarAlt className="badge-ico" />}
                              {app.status === 'Applied' && <FaHourglassHalf className="badge-ico" />}
                              {app.status === 'Rejected' && <FaTimesCircle className="badge-ico" />}
                              {app.status}
                            </span>
                          </td>
                          <td>
                            <Link to={`/job/${app.jobId}`} className="table-btn-link">View</Link>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            )}

            {activeSection === 'notifications' && (
              <motion.div
                key="notifications"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="section-view glass-panel padding-box"
              >
                <div className="profile-header-edit">
                  <h2>Notifications</h2>
                  <button className="reset-btn" onClick={markAllNotificationsRead}>Mark all as read</button>
                </div>

                <div className="notifications-list">
                  {notifications.map(not => (
                    <div key={not.id} className={`notification-item ${not.unread ? 'unread' : ''}`}>
                      <div className="not-header">
                        <h4>{not.title}</h4>
                        <span>{not.time}</span>
                      </div>
                      <p>{not.message}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
};

export default CandidateDashboard;
