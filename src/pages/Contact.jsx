import React, { useState } from 'react';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaPaperPlane, FaPlus, FaMinus } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSending, setIsSending] = useState(false);
  const [sentSuccess, setSentSuccess] = useState(false);
  const [expandedFaq, setExpandedFaq] = useState(null);

  const faqs = [
    {
      q: "How does the AI Match percentage work?",
      a: "Our AI analysis parses your resume's technical text, comparing semantic keywords and experience levels directly with criteria indexed inside specific job posts, mapping match percentages."
    },
    {
      q: "Is JobSphere free for job seekers?",
      a: "Yes! JobSphere is 100% free for candidates to search, apply, use the AI matcher, estimate salaries, and build resumes."
    },
    {
      q: "How can I post jobs as an employer?",
      a: "Navigate to the Employer Dashboard in the top right menu, where you can easily draft and submit job listings using our post job wizard."
    },
    {
      q: "Can I download my resume as a PDF?",
      a: "Absolutely! The Resume Builder Live Preview contains a print layout action. Clicking 'Print / Save PDF' allows you to download a clean formatted PDF."
    }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSending(true);
    
    setTimeout(() => {
      setIsSending(false);
      setSentSuccess(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSentSuccess(false), 4000);
    }, 1500);
  };

  const toggleFaq = (idx) => {
    setExpandedFaq(expandedFaq === idx ? null : idx);
  };

  return (
    <div className="contact-page">
      <section className="contact-hero gradient-bg">
        <div className="hero-overlay"></div>
        <div className="hero-text-container" data-aos="fade-up">
          <h1>Get In Touch With Us</h1>
          <p>Have questions about JobSphere? Contact our tech support or corporate relations team.</p>
        </div>
      </section>

      <div className="contact-container">
        {/* Contact Info Cards */}
        <div className="contact-info-grid" data-aos="fade-right">
          <div className="contact-info-card glass-panel">
            <FaPhoneAlt className="icon blue" />
            <div>
              <h3>Call Support</h3>
              <p>+1 (555) 345-6789</p>
              <span>Mon-Fri: 9 AM - 6 PM PST</span>
            </div>
          </div>
          <div className="contact-info-card glass-panel">
            <FaEnvelope className="icon purple" />
            <div>
              <h3>Email Queries</h3>
              <p>contact@jobsphere.com</p>
              <span>Standard 24h response rates</span>
            </div>
          </div>
          <div className="contact-info-card glass-panel">
            <FaMapMarkerAlt className="icon cyan" />
            <div>
              <h3>Corporate HQ</h3>
              <p>100 Innovation Way, Suite 400</p>
              <span>San Francisco, CA 94107</span>
            </div>
          </div>
        </div>

        {/* Contact Form (Glassmorphism) */}
        <div className="contact-form-card glass-panel" data-aos="fade-left">
          <h3>Send Us a Message</h3>
          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-row">
              <div className="form-field">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-field">
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>
            
            <div className="form-field">
              <input
                type="text"
                name="subject"
                placeholder="Subject Matter"
                value={formData.subject}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-field">
              <textarea
                name="message"
                rows="5"
                placeholder="Describe your request or details..."
                value={formData.message}
                onChange={handleInputChange}
                required
              ></textarea>
            </div>

            <button type="submit" className="glow-button btn-contact-submit" disabled={isSending}>
              {isSending ? 'Sending...' : sentSuccess ? 'Message Sent!' : <><FaPaperPlane /> <span>Send Message</span></>}
            </button>
          </form>
        </div>
      </div>

      {/* Map & FAQ Section */}
      <div className="map-faq-container">
        {/* FAQ Accordion (Left) */}
        <div className="faq-wrapper glass-panel" data-aos="fade-right">
          <h2>Frequently Asked Questions</h2>
          <div className="accordion">
            {faqs.map((faq, idx) => (
              <div key={idx} className="accordion-item">
                <button className="accordion-trigger" onClick={() => toggleFaq(idx)}>
                  <span>{faq.q}</span>
                  {expandedFaq === idx ? <FaMinus className="icon" /> : <FaPlus className="icon" />}
                </button>
                <AnimatePresence initial={false}>
                  {expandedFaq === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="accordion-content"
                    >
                      <p>{faq.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>

        {/* Map Mock Widget (Right) */}
        <div className="map-widget glass-panel" data-aos="fade-left">
          <div className="map-placeholder">
            <div className="map-grid-mesh"></div>
            <div className="pulse-pin"></div>
            <div className="map-details-card glass-panel">
              <h4>San Francisco HQ</h4>
              <p>JobSphere Tech Hub</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
