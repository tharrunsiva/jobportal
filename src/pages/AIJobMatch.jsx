import React, { useState, useEffect } from 'react';
import { FaUpload, FaCheckCircle, FaExclamationTriangle, FaGraduationCap, FaArrowRight, FaBrain, FaFilePdf } from 'react-icons/fa';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import './AIJobMatch.css';

const AIJobMatch = () => {
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState('idle'); // idle -> uploading -> analyzing -> done
  const [analysisText, setAnalysisText] = useState('');
  const [jobs, setJobs] = useState([]);
  const [matchingScore, setMatchingScore] = useState(85);

  const matchedSkills = ["React", "JavaScript", "HTML5", "CSS3", "Git", "Figma"];
  const missingSkills = ["TypeScript", "Zustand", "Redux", "TailwindCSS", "Jest"];

  const suggestedCourses = [
    { title: "TypeScript Core Mastery", provider: "Udemy", duration: "12 hours", link: "#" },
    { title: "State Management in React (Zustand & Redux)", provider: "Coursera", duration: "8 hours", link: "#" },
    { title: "Testing React Apps with Jest & Cypress", provider: "Frontend Masters", duration: "16 hours", link: "#" }
  ];

  useEffect(() => {
    axios.get('/data/jobs.json')
      .then(res => setJobs(res.data.slice(0, 3))) // Recommended jobs
      .catch(err => console.error(err));
  }, []);

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    startMockUpload();
  };

  const handleFileSelect = (e) => {
    if (e.target.files.length > 0) {
      startMockUpload();
    }
  };

  const startMockUpload = () => {
    setIsUploading(true);
    setCurrentStep('uploading');
    setUploadProgress(0);
    
    // Simulate upload progress
    const uploadInterval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(uploadInterval);
          startMockAnalysis();
          return 100;
        }
        return prev + 10;
      });
    }, 150);
  };

  const startMockAnalysis = () => {
    setCurrentStep('analyzing');
    const steps = [
      "Extracting text layouts...",
      "Identifying skills vectors...",
      "Comparing with jobs indices...",
      "Mapping course matches..."
    ];
    
    let index = 0;
    setAnalysisText(steps[index]);
    
    const analysisInterval = setInterval(() => {
      index++;
      if (index >= steps.length) {
        clearInterval(analysisInterval);
        setCurrentStep('done');
      } else {
        setAnalysisText(steps[index]);
      }
    }, 800);
  };

  // SVG Circular progress math
  const radius = 60;
  const stroke = 8;
  const normalizedRadius = radius - stroke * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (matchingScore / 100) * circumference;

  const handleReset = () => {
    setCurrentStep('idle');
    setUploadProgress(0);
    setIsUploading(false);
  };

  return (
    <div className="ai-match-page">
      <section className="ai-hero gradient-bg">
        <div className="hero-overlay"></div>
        <div className="hero-text-container" data-aos="fade-up">
          <h1>AI-Powered Job Matcher</h1>
          <p>Scan your resume with our AI parser to find skills gaps and get matched to jobs instantly.</p>
        </div>
      </section>

      <div className="ai-container">
        <AnimatePresence mode="wait">
          {currentStep === 'idle' && (
            <motion.div
              key="idle"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="upload-panel glass-panel"
              onDragOver={handleDragOver}
              onDrop={handleDrop}
              data-aos="fade-up"
            >
              <div className="upload-icon-box">
                <FaUpload className="u-icon" />
              </div>
              <h3>Upload Your Resume</h3>
              <p>Drag and drop your PDF or DOCX file here, or browse local folders.</p>
              
              <div className="upload-actions">
                <label className="glow-button btn-upload-label">
                  Browse Files
                  <input type="file" accept=".pdf,.doc,.docx" onChange={handleFileSelect} style={{ display: 'none' }} />
                </label>
              </div>
              <span className="file-formats-note">Supported formats: PDF, DOCX (Max 5MB)</span>
            </motion.div>
          )}

          {currentStep === 'uploading' && (
            <motion.div
              key="uploading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="processing-panel glass-panel"
            >
              <div className="loader-icon-box pulsing">
                <FaFilePdf className="p-icon" />
              </div>
              <h3>Uploading PDF...</h3>
              <div className="progress-bar-container">
                <div className="progress-bar-fill" style={{ width: `${uploadProgress}%` }}></div>
              </div>
              <span className="progress-text">{uploadProgress}% uploaded</span>
            </motion.div>
          )}

          {currentStep === 'analyzing' && (
            <motion.div
              key="analyzing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="processing-panel glass-panel"
            >
              <div className="loader-icon-box spinning">
                <FaBrain className="p-icon brain-purple" />
              </div>
              <h3>AI Analysis In Progress</h3>
              <p className="analysis-status">{analysisText}</p>
            </motion.div>
          )}

          {currentStep === 'done' && (
            <motion.div
              key="done"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="results-panel"
            >
              <div className="results-grid">
                {/* Score Circular gauge */}
                <div className="score-card glass-panel" data-aos="fade-right">
                  <h3>Overall Match Score</h3>
                  <div className="circle-gauge-container">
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
                    <span className="score-percent-val">{matchingScore}%</span>
                  </div>
                  <p>Your resume matches 85% of typical requirements for Frontend & SPA developers.</p>
                  <button className="reset-upload-btn" onClick={handleReset}>Scan Another Resume</button>
                </div>

                {/* Skills Analysis */}
                <div className="skills-analysis-card glass-panel" data-aos="fade-left">
                  <div className="analysis-section-block">
                    <h3 className="section-title-icon green"><FaCheckCircle /> Matched Skills</h3>
                    <div className="badge-grid">
                      {matchedSkills.map((s, i) => (
                        <span key={i} className="skill-pill-match matched">{s}</span>
                      ))}
                    </div>
                  </div>

                  <div className="analysis-section-block margin-top">
                    <h3 className="section-title-icon red"><FaExclamationTriangle /> Missing Skills Gap</h3>
                    <div className="badge-grid">
                      {missingSkills.map((s, i) => (
                        <span key={i} className="skill-pill-match missing">{s}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Course suggestions */}
              <div className="courses-section-box glass-panel" data-aos="fade-up">
                <h3>Recommended Courses to Fill Gaps</h3>
                <div className="courses-grid">
                  {suggestedCourses.map((c, idx) => (
                    <div key={idx} className="course-card glass-card">
                      <div className="course-header">
                        <div className="course-icon"><FaGraduationCap /></div>
                        <div>
                          <h4>{c.title}</h4>
                          <p>{c.provider} &bull; {c.duration}</p>
                        </div>
                      </div>
                      <a href={c.link} className="course-learn-btn">Learn Course <FaArrowRight /></a>
                    </div>
                  ))}
                </div>
              </div>

              {/* Suggested jobs matching category */}
              <div className="matched-jobs-wrapper glass-panel" data-aos="fade-up">
                <h3>Suggested Job Openings For You</h3>
                <div className="matched-jobs-list">
                  {jobs.map(job => (
                    <div key={job.id} className="matched-job-item glass-card">
                      <div className="m-job-left">
                        <div className={`logo-initials bg-gradient-to-r ${job.logoColor}`}>{job.logoInitials}</div>
                        <div>
                          <h4>{job.title}</h4>
                          <p>{job.companyName} &bull; {job.location}</p>
                        </div>
                      </div>
                      <div className="m-job-right">
                        <span>{job.salary}</span>
                        <Link to={`/job/${job.id}`} className="glow-button btn-apply-dash">Apply Now</Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default AIJobMatch;
