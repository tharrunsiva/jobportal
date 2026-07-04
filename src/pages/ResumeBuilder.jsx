import React, { useState } from 'react';
import { FaUser, FaGraduationCap, FaBriefcase, FaCode, FaFolderOpen, FaAward, FaPrint, FaArrowLeft, FaArrowRight, FaCheck } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import './ResumeBuilder.css';

const ResumeBuilder = () => {
  const [currentStep, setCurrentStep] = useState(1);
  
  // Resume state structure
  const [resumeData, setResumeData] = useState({
    name: 'Alex Carter',
    title: 'React & Frontend Developer',
    email: 'alex.carter@jobsphere.com',
    phone: '+1 (555) 234-5678',
    location: 'San Jose, CA',
    bio: 'Passionate React developer with 3+ years of professional experience building responsive, highly functional user interfaces. Skilled in modern ES6+ Javascript, CSS Grid/Flexbox, state management, and Framer Motion.',
    education: [
      { degree: 'B.S. in Computer Science', school: 'San Jose State University', year: '2019 - 2023' }
    ],
    experience: [
      { role: 'Frontend Developer', company: 'DigitalCraft Co.', duration: '2024 - Present', details: 'Developing responsive eCommerce web applications, optimizing component load times by 25%, and maintaining atomic CSS design tokens.' }
    ],
    skills: 'React, JavaScript, Redux, HTML5, CSS3, Git, Figma, Webpack',
    projects: [
      { title: 'CryptoTracker Dashboard', tech: 'React, Axios, Chart.js', desc: 'A dynamic dashboard showing cryptocurrency rates, historical analysis graphs, and localized transaction trackers.' }
    ],
    certificates: [
      { name: 'Advanced React Frameworks Certificate', issuer: 'Meta / Coursera', year: '2024' }
    ]
  });

  const steps = [
    { id: 1, name: 'Personal', icon: <FaUser /> },
    { id: 2, name: 'Education', icon: <FaGraduationCap /> },
    { id: 3, name: 'Experience', icon: <FaBriefcase /> },
    { id: 4, name: 'Skills', icon: <FaCode /> },
    { id: 5, name: 'Projects', icon: <FaFolderOpen /> },
    { id: 6, name: 'Certificates', icon: <FaAward /> }
  ];

  // Forms change inputs
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setResumeData(prev => ({ ...prev, [name]: value }));
  };

  // Nested arrays change inputs
  const handleArrayChange = (index, field, value, section) => {
    setResumeData(prev => {
      const updatedArray = [...prev[section]];
      updatedArray[index] = { ...updatedArray[index], [field]: value };
      return { ...prev, [section]: updatedArray };
    });
  };

  const addArrayItem = (section, template) => {
    setResumeData(prev => ({
      ...prev,
      [section]: [...prev[section], template]
    }));
  };

  const removeArrayItem = (index, section) => {
    setResumeData(prev => ({
      ...prev,
      [section]: prev[section].filter((_, i) => i !== index)
    }));
  };

  // Navigations
  const nextStep = () => {
    if (currentStep < 6) setCurrentStep(prev => prev + 1);
  };

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(prev => prev - 1);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="resume-builder-page">
      <section className="resume-hero gradient-bg">
        <div className="hero-overlay"></div>
        <div className="hero-text-container" data-aos="fade-up">
          <h1>Interactive Resume Builder</h1>
          <p>Create a stunning, industry-approved resume in real-time. Fast, customizable, and clean.</p>
        </div>
      </section>

      <div className="resume-container">
        {/* Step Wizard Form (Left) */}
        <div className="builder-form-wrapper glass-panel" data-aos="fade-right">
          {/* Progress Timeline */}
          <div className="progress-timeline-bar">
            {steps.map(step => (
              <div 
                key={step.id} 
                className={`step-bubble ${currentStep === step.id ? 'active' : ''} ${currentStep > step.id ? 'completed' : ''}`}
                onClick={() => setCurrentStep(step.id)}
              >
                <div className="bubble-icon-box">
                  {currentStep > step.id ? <FaCheck /> : step.icon}
                </div>
                <span>{step.name}</span>
              </div>
            ))}
          </div>

          <div className="builder-form-body">
            <AnimatePresence mode="wait">
              {currentStep === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="step-form"
                >
                  <h3>Personal Information</h3>
                  <div className="form-grid">
                    <div className="form-field">
                      <label>Full Name</label>
                      <input type="text" name="name" value={resumeData.name} onChange={handleInputChange} />
                    </div>
                    <div className="form-field">
                      <label>Professional Title</label>
                      <input type="text" name="title" value={resumeData.title} onChange={handleInputChange} />
                    </div>
                    <div className="form-field">
                      <label>Email Address</label>
                      <input type="email" name="email" value={resumeData.email} onChange={handleInputChange} />
                    </div>
                    <div className="form-field">
                      <label>Phone Number</label>
                      <input type="text" name="phone" value={resumeData.phone} onChange={handleInputChange} />
                    </div>
                    <div className="form-field">
                      <label>Location</label>
                      <input type="text" name="location" value={resumeData.location} onChange={handleInputChange} />
                    </div>
                    <div className="form-field full-width">
                      <label>Professional Summary</label>
                      <textarea name="bio" rows="4" value={resumeData.bio} onChange={handleInputChange}></textarea>
                    </div>
                  </div>
                </motion.div>
              )}

              {currentStep === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="step-form"
                >
                  <div className="step-form-header">
                    <h3>Education</h3>
                    <button 
                      className="glow-button btn-add-array"
                      onClick={() => addArrayItem('education', { degree: '', school: '', year: '' })}
                    >
                      + Add Education
                    </button>
                  </div>

                  {resumeData.education.map((edu, idx) => (
                    <div key={idx} className="array-item-card glass-panel">
                      <div className="card-header-row">
                        <h4>Education #{idx + 1}</h4>
                        {resumeData.education.length > 1 && (
                          <button className="btn-remove" onClick={() => removeArrayItem(idx, 'education')}>Remove</button>
                        )}
                      </div>
                      <div className="form-grid">
                        <div className="form-field">
                          <label>Degree / Qualification</label>
                          <input 
                            type="text" 
                            value={edu.degree} 
                            onChange={(e) => handleArrayChange(idx, 'degree', e.target.value, 'education')} 
                          />
                        </div>
                        <div className="form-field">
                          <label>School / University</label>
                          <input 
                            type="text" 
                            value={edu.school} 
                            onChange={(e) => handleArrayChange(idx, 'school', e.target.value, 'education')} 
                          />
                        </div>
                        <div className="form-field">
                          <label>Year Completed</label>
                          <input 
                            type="text" 
                            placeholder="e.g. 2019 - 2023"
                            value={edu.year} 
                            onChange={(e) => handleArrayChange(idx, 'year', e.target.value, 'education')} 
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}

              {currentStep === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="step-form"
                >
                  <div className="step-form-header">
                    <h3>Work Experience</h3>
                    <button 
                      className="glow-button btn-add-array"
                      onClick={() => addArrayItem('experience', { role: '', company: '', duration: '', details: '' })}
                    >
                      + Add Experience
                    </button>
                  </div>

                  {resumeData.experience.map((exp, idx) => (
                    <div key={idx} className="array-item-card glass-panel">
                      <div className="card-header-row">
                        <h4>Position #{idx + 1}</h4>
                        {resumeData.experience.length > 1 && (
                          <button className="btn-remove" onClick={() => removeArrayItem(idx, 'experience')}>Remove</button>
                        )}
                      </div>
                      <div className="form-grid">
                        <div className="form-field">
                          <label>Role / Position Title</label>
                          <input 
                            type="text" 
                            value={exp.role} 
                            onChange={(e) => handleArrayChange(idx, 'role', e.target.value, 'experience')} 
                          />
                        </div>
                        <div className="form-field">
                          <label>Company Name</label>
                          <input 
                            type="text" 
                            value={exp.company} 
                            onChange={(e) => handleArrayChange(idx, 'company', e.target.value, 'experience')} 
                          />
                        </div>
                        <div className="form-field">
                          <label>Duration</label>
                          <input 
                            type="text" 
                            placeholder="e.g. 2022 - Present"
                            value={exp.duration} 
                            onChange={(e) => handleArrayChange(idx, 'duration', e.target.value, 'experience')} 
                          />
                        </div>
                        <div className="form-field full-width">
                          <label>Key Responsibilities & Achievements</label>
                          <textarea 
                            rows="3" 
                            value={exp.details} 
                            onChange={(e) => handleArrayChange(idx, 'details', e.target.value, 'experience')}
                          ></textarea>
                        </div>
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}

              {currentStep === 4 && (
                <motion.div
                  key="step4"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="step-form"
                >
                  <h3>Key Skills</h3>
                  <div className="form-field">
                    <label>Skills (Comma-separated list)</label>
                    <textarea 
                      name="skills" 
                      rows="5" 
                      placeholder="e.g. React, JavaScript, HTML5, CSS3, Git, Redux"
                      value={resumeData.skills} 
                      onChange={handleInputChange}
                    ></textarea>
                    <span className="field-hint">Separate individual skills with a comma (e.g. React, Git, Figma)</span>
                  </div>
                </motion.div>
              )}

              {currentStep === 5 && (
                <motion.div
                  key="step5"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="step-form"
                >
                  <div className="step-form-header">
                    <h3>Projects</h3>
                    <button 
                      className="glow-button btn-add-array"
                      onClick={() => addArrayItem('projects', { title: '', tech: '', desc: '' })}
                    >
                      + Add Project
                    </button>
                  </div>

                  {resumeData.projects.map((proj, idx) => (
                    <div key={idx} className="array-item-card glass-panel">
                      <div className="card-header-row">
                        <h4>Project #{idx + 1}</h4>
                        {resumeData.projects.length > 1 && (
                          <button className="btn-remove" onClick={() => removeArrayItem(idx, 'projects')}>Remove</button>
                        )}
                      </div>
                      <div className="form-grid">
                        <div className="form-field">
                          <label>Project Title</label>
                          <input 
                            type="text" 
                            value={proj.title} 
                            onChange={(e) => handleArrayChange(idx, 'title', e.target.value, 'projects')} 
                          />
                        </div>
                        <div className="form-field">
                          <label>Technologies Used</label>
                          <input 
                            type="text" 
                            value={proj.tech} 
                            onChange={(e) => handleArrayChange(idx, 'tech', e.target.value, 'projects')} 
                          />
                        </div>
                        <div className="form-field full-width">
                          <label>Short Description</label>
                          <textarea 
                            rows="2" 
                            value={proj.desc} 
                            onChange={(e) => handleArrayChange(idx, 'desc', e.target.value, 'projects')}
                          ></textarea>
                        </div>
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}

              {currentStep === 6 && (
                <motion.div
                  key="step6"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="step-form"
                >
                  <div className="step-form-header">
                    <h3>Certifications</h3>
                    <button 
                      className="glow-button btn-add-array"
                      onClick={() => addArrayItem('certificates', { name: '', issuer: '', year: '' })}
                    >
                      + Add Certificate
                    </button>
                  </div>

                  {resumeData.certificates.map((cert, idx) => (
                    <div key={idx} className="array-item-card glass-panel">
                      <div className="card-header-row">
                        <h4>Certificate #{idx + 1}</h4>
                        {resumeData.certificates.length > 1 && (
                          <button className="btn-remove" onClick={() => removeArrayItem(idx, 'certificates')}>Remove</button>
                        )}
                      </div>
                      <div className="form-grid">
                        <div className="form-field">
                          <label>Certificate Name</label>
                          <input 
                            type="text" 
                            value={cert.name} 
                            onChange={(e) => handleArrayChange(idx, 'name', e.target.value, 'certificates')} 
                          />
                        </div>
                        <div className="form-field">
                          <label>Issuing Organization</label>
                          <input 
                            type="text" 
                            value={cert.issuer} 
                            onChange={(e) => handleArrayChange(idx, 'issuer', e.target.value, 'certificates')} 
                          />
                        </div>
                        <div className="form-field">
                          <label>Year Completed</label>
                          <input 
                            type="text" 
                            value={cert.year} 
                            onChange={(e) => handleArrayChange(idx, 'year', e.target.value, 'certificates')} 
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Form Actions */}
          <div className="builder-actions-footer">
            <button 
              className="btn-wizard-nav" 
              onClick={prevStep} 
              disabled={currentStep === 1}
            >
              <FaArrowLeft /> Back
            </button>
            
            {currentStep < 6 ? (
              <button className="glow-button btn-wizard-nav" onClick={nextStep}>
                Next <FaArrowRight />
              </button>
            ) : (
              <button className="glow-button btn-wizard-nav" onClick={handlePrint}>
                <FaPrint /> Print Resume
              </button>
            )}
          </div>
        </div>

        {/* Live Preview CV Template (Right) */}
        <div className="resume-preview-wrapper glass-panel" data-aos="fade-left">
          <div className="preview-header-box">
            <h3>Live Preview</h3>
            <button className="print-doc-btn" onClick={handlePrint}><FaPrint /> Print / Save PDF</button>
          </div>

          {/* Actual Printable CV Layout */}
          <div className="cv-document-printable" id="printableCV">
            {/* CV Header */}
            <div className="cv-header">
              <h1>{resumeData.name || 'Your Name'}</h1>
              <p className="cv-subtitle-title">{resumeData.title || 'Professional Title'}</p>
              
              <div className="cv-contact-row">
                {resumeData.email && <span>{resumeData.email}</span>}
                {resumeData.phone && <span>{resumeData.phone}</span>}
                {resumeData.location && <span>{resumeData.location}</span>}
              </div>
            </div>

            {/* CV Summary */}
            {resumeData.bio && (
              <div className="cv-section">
                <h4 className="cv-heading">Professional Summary</h4>
                <p className="cv-body-text">{resumeData.bio}</p>
              </div>
            )}

            {/* CV Experience */}
            {resumeData.experience.length > 0 && (
              <div className="cv-section">
                <h4 className="cv-heading">Professional Experience</h4>
                {resumeData.experience.map((exp, i) => (
                  <div key={i} className="cv-item-block">
                    <div className="cv-item-header">
                      <h5>{exp.role || 'Role Name'}</h5>
                      <span className="cv-date">{exp.duration}</span>
                    </div>
                    <div className="cv-company-sub">{exp.company || 'Company Name'}</div>
                    {exp.details && <p className="cv-body-text">{exp.details}</p>}
                  </div>
                ))}
              </div>
            )}

            {/* CV Education */}
            {resumeData.education.length > 0 && (
              <div className="cv-section">
                <h4 className="cv-heading">Education</h4>
                {resumeData.education.map((edu, i) => (
                  <div key={i} className="cv-item-block">
                    <div className="cv-item-header">
                      <h5>{edu.degree || 'Degree Title'}</h5>
                      <span className="cv-date">{edu.year}</span>
                    </div>
                    <div className="cv-company-sub">{edu.school || 'School Name'}</div>
                  </div>
                ))}
              </div>
            )}

            {/* CV Skills */}
            {resumeData.skills && (
              <div className="cv-section">
                <h4 className="cv-heading">Core Skills</h4>
                <div className="cv-skills-list">
                  {resumeData.skills.split(',').map((s, i) => {
                    const cleanSkill = s.trim();
                    return cleanSkill ? <span key={i} className="cv-skill-pill">{cleanSkill}</span> : null;
                  })}
                </div>
              </div>
            )}

            {/* CV Projects */}
            {resumeData.projects.length > 0 && resumeData.projects[0].title && (
              <div className="cv-section">
                <h4 className="cv-heading">Featured Projects</h4>
                {resumeData.projects.map((proj, i) => (
                  <div key={i} className="cv-item-block">
                    <div className="cv-item-header">
                      <h5>{proj.title}</h5>
                      <span className="cv-date font-normal">{proj.tech}</span>
                    </div>
                    <p className="cv-body-text">{proj.desc}</p>
                  </div>
                ))}
              </div>
            )}

            {/* CV Certificates */}
            {resumeData.certificates.length > 0 && resumeData.certificates[0].name && (
              <div className="cv-section">
                <h4 className="cv-heading">Certificates</h4>
                {resumeData.certificates.map((cert, i) => (
                  <div key={i} className="cv-item-block">
                    <div className="cv-item-header">
                      <h5>{cert.name}</h5>
                      <span className="cv-date">{cert.year}</span>
                    </div>
                    <div className="cv-company-sub">{cert.issuer}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumeBuilder;
