import React, { useState, useEffect } from 'react';
import { FaBuilding, FaUserTie, FaCheckCircle, FaTimesCircle, FaPlus, FaTrash, FaEye, FaSearch, FaMapMarkerAlt, FaBriefcase, FaEnvelope, FaCalendarAlt } from 'react-icons/fa';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js';
import { Line } from 'react-chartjs-2';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import './EmployerDashboard.css';

// Register ChartJS
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

const EmployerDashboard = () => {
  const [employer, setEmployer] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [applicants, setApplicants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // New Job Form State
  const [newJob, setNewJob] = useState({
    title: '',
    location: '',
    workMode: 'Remote',
    salary: '$80,000 - $100,000',
    experience: '3+ Years',
    category: 'IT',
    description: '',
    skills: ''
  });

  useEffect(() => {
    setLoading(true);
    axios.get('/data/users.json')
      .then(res => {
        const emp = res.data.employer;
        setEmployer(emp);
        setJobs(emp.jobsList);
        setApplicants(emp.recentApplicants);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading || !employer) {
    return (
      <div className="dashboard-loading-page">
        <div className="spinner"></div>
        <p>Loading Employer Dashboard...</p>
      </div>
    );
  }

  // Dashboard Stats derived from dynamic states
  const totalPostings = jobs.length;
  const totalApplicants = applicants.length + 80; // mock constant + list length
  const shortlistedCount = applicants.filter(a => a.status === 'Shortlisted').length + 15;
  const rejectedCount = applicants.filter(a => a.status === 'Rejected').length + 42;

  // Chart configuration
  const chartData = {
    labels: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    datasets: [{
      label: 'Applicants Received This Week',
      data: [12, 19, 15, 24, 22, 10, 14],
      borderColor: '#06B6D4',
      backgroundColor: 'rgba(6, 182, 212, 0.1)',
      fill: true,
      tension: 0.4
    }]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: { color: '#94A3B8' }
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

  // Actions
  const handleShortlist = (appId) => {
    setApplicants(prev => prev.map(a => a.id === appId ? { ...a, status: 'Shortlisted' } : a));
  };

  const handleReject = (appId) => {
    setApplicants(prev => prev.map(a => a.id === appId ? { ...a, status: 'Rejected' } : a));
  };

  const handleDeleteJob = (jobId) => {
    setJobs(prev => prev.filter(j => j.id !== jobId));
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setNewJob(prev => ({ ...prev, [name]: value }));
  };

  const handleCreateJob = (e) => {
    e.preventDefault();
    if (!newJob.title || !newJob.location) return;

    const createdJob = {
      id: `job-custom-${Date.now()}`,
      title: newJob.title,
      location: newJob.location,
      workMode: newJob.workMode,
      status: 'Active',
      applicantsCount: 0,
      datePosted: new Date().toISOString().split('T')[0]
    };

    setJobs(prev => [createdJob, ...prev]);
    setIsModalOpen(false);

    // Reset Form
    setNewJob({
      title: '',
      location: '',
      workMode: 'Remote',
      salary: '$80,000 - $100,000',
      experience: '3+ Years',
      category: 'IT',
      description: '',
      skills: ''
    });
  };

  return (
    <div className="employer-dashboard-page">
      <div className="employer-dashboard-layout">
        {/* Sidebar */}
        <aside className="emp-sidebar glass-panel">
          <div className="emp-profile-widget">
            <div className={`emp-avatar bg-gradient-to-r ${employer.avatarColor}`}>
              {employer.avatar}
            </div>
            <h3>{employer.name}</h3>
            <p>{employer.role}</p>
            <span className="company-badge">{employer.companyName}</span>
          </div>

          <button className="glow-button btn-post-job-trigger" onClick={() => setIsModalOpen(true)}>
            <FaPlus /> Post a New Job
          </button>
        </aside>

        {/* Content Panel */}
        <main className="emp-content">
          {/* Metric widgets */}
          <div className="emp-metrics-grid">
            <div className="metric-card glass-panel">
              <div className="m-icon-box blue"><FaBriefcase /></div>
              <div className="m-text">
                <h3>{totalPostings}</h3>
                <p>Active Job Posts</p>
              </div>
            </div>
            <div className="metric-card glass-panel">
              <div className="m-icon-box purple"><FaUserTie /></div>
              <div className="m-text">
                <h3>{totalApplicants}</h3>
                <p>Total Applicants</p>
              </div>
            </div>
            <div className="metric-card glass-panel">
              <div className="m-icon-box cyan"><FaCheckCircle /></div>
              <div className="m-text">
                <h3>{shortlistedCount}</h3>
                <p>Shortlisted</p>
              </div>
            </div>
            <div className="metric-card glass-panel">
              <div className="m-icon-box red"><FaTimesCircle /></div>
              <div className="m-text">
                <h3>{rejectedCount}</h3>
                <p>Rejected</p>
              </div>
            </div>
          </div>

          {/* Analytics line chart */}
          <div className="emp-chart-wrapper glass-panel" data-aos="fade-up">
            <h3>Applicant Volume Analytics</h3>
            <div className="emp-canvas-container">
              <Line data={chartData} options={chartOptions} />
            </div>
          </div>

          {/* Job Management Table */}
          <div className="emp-table-wrapper glass-panel" data-aos="fade-up">
            <div className="table-header-box">
              <h3>Active Job Postings</h3>
            </div>
            <div className="table-responsive">
              <table className="dashboard-table">
                <thead>
                  <tr>
                    <th>Job Title</th>
                    <th>Location</th>
                    <th>Mode</th>
                    <th>Date Posted</th>
                    <th>Applicants</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {jobs.map(job => (
                    <tr key={job.id}>
                      <td className="bold">{job.title}</td>
                      <td>{job.location}</td>
                      <td>{job.workMode}</td>
                      <td>{job.datePosted}</td>
                      <td className="bold text-center">{job.applicantsCount}</td>
                      <td>
                        <span className={`status-badge ${job.status === 'Active' ? 'shortlisted' : 'applied'}`}>
                          {job.status}
                        </span>
                      </td>
                      <td>
                        <div className="actions-flex">
                          <button
                            className="btn-trash"
                            onClick={() => handleDeleteJob(job.id)}
                            aria-label="Delete Posting"
                          >
                            <FaTrash />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Recent Applicants Section */}
          <div className="recent-applicants-wrapper glass-panel" data-aos="fade-up">
            <h3>Recent Applicants</h3>
            <div className="applicants-list">
              {applicants.map(app => (
                <div key={app.id} className="applicant-item glass-card">
                  <div className="app-profile">
                    <div className="app-avatar">{app.name.charAt(0)}</div>
                    <div>
                      <h4>{app.name}</h4>
                      <p>{app.role} &bull; {app.appliedDate}</p>
                      <span className="app-email"><FaEnvelope /> {app.email}</span>
                    </div>
                  </div>

                  <div className="app-score-details">
                    <div className="score-label">Match Score</div>
                    <div className={`score-badge ${app.matchScore >= 80 ? 'high' : 'medium'}`}>
                      {app.matchScore}%
                    </div>
                  </div>

                  <div className="app-actions">
                    {app.status === 'Applied' ? (
                      <>
                        <button className="btn-approve" onClick={() => handleShortlist(app.id)}>Shortlist</button>
                        <button className="btn-reject" onClick={() => handleReject(app.id)}>Reject</button>
                      </>
                    ) : (
                      <span className={`status-badge ${app.status.toLowerCase()}`}>
                        {app.status}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>

      {/* Post a Job Modal Overlay */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="modal-backdrop">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="modal-content glass-panel"
            >
              <div className="modal-header">
                <h2>Post a New Job</h2>
                <button className="close-modal-btn" onClick={() => setIsModalOpen(false)}>&times;</button>
              </div>

              <form onSubmit={handleCreateJob} className="modal-form">
                <div className="form-row-double">
                  <div className="form-field">
                    <label>Job Title *</label>
                    <input
                      type="text"
                      name="title"
                      placeholder="e.g. Senior Frontend Engineer"
                      value={newJob.title}
                      onChange={handleFormChange}
                      required
                    />
                  </div>
                  <div className="form-field">
                    <label>Location *</label>
                    <input
                      type="text"
                      name="location"
                      placeholder="e.g. San Francisco, CA"
                      value={newJob.location}
                      onChange={handleFormChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-row-double">
                  <div className="form-field">
                    <label>Work Mode</label>
                    <select name="workMode" value={newJob.workMode} onChange={handleFormChange}>
                      <option value="Remote">Remote</option>
                      <option value="Hybrid">Hybrid</option>
                      <option value="Onsite">Onsite</option>
                    </select>
                  </div>
                  <div className="form-field">
                    <label>Salary Range</label>
                    <input
                      type="text"
                      name="salary"
                      placeholder="e.g. $100,000 - $125,000"
                      value={newJob.salary}
                      onChange={handleFormChange}
                    />
                  </div>
                </div>

                <div className="form-row-double">
                  <div className="form-field">
                    <label>Experience Requirement</label>
                    <input
                      type="text"
                      name="experience"
                      placeholder="e.g. 3+ Years"
                      value={newJob.experience}
                      onChange={handleFormChange}
                    />
                  </div>
                  <div className="form-field">
                    <label>Category</label>
                    <select name="category" value={newJob.category} onChange={handleFormChange}>
                      <option value="IT">IT & Software</option>
                      <option value="Marketing">Marketing</option>
                      <option value="Finance">Finance</option>
                      <option value="Healthcare">Healthcare</option>
                      <option value="Design">Design & Creative</option>
                      <option value="Sales">Sales</option>
                      <option value="Engineering">Engineering</option>
                    </select>
                  </div>
                </div>

                <div className="form-field">
                  <label>Skills Required (comma separated)</label>
                  <input
                    type="text"
                    name="skills"
                    placeholder="e.g. React, Redux, TailwindCSS"
                    value={newJob.skills}
                    onChange={handleFormChange}
                  />
                </div>

                <div className="form-field">
                  <label>Job Description</label>
                  <textarea
                    name="description"
                    rows="4"
                    placeholder="Provide details about the job role, benefits, and specifications..."
                    value={newJob.description}
                    onChange={handleFormChange}
                  ></textarea>
                </div>

                <div className="modal-footer-actions">
                  <button type="button" className="btn-cancel" onClick={() => setIsModalOpen(false)}>Cancel</button>
                  <button type="submit" className="glow-button btn-post-submit">Post Job</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default EmployerDashboard;
