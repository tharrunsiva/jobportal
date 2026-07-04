import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';

// Context provider
import { ThemeProvider } from './context/ThemeContext';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import Jobs from './pages/Jobs';
import JobDetails from './pages/JobDetails';
import CompanyProfile from './pages/CompanyProfile';
import ResumeBuilder from './pages/ResumeBuilder';
import AIJobMatch from './pages/AIJobMatch';
import SalaryPredictor from './pages/SalaryPredictor';
import CandidateDashboard from './pages/CandidateDashboard';
import EmployerDashboard from './pages/EmployerDashboard';
import Contact from './pages/Contact';

// Scroll To Top on route change helper
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
};

function App() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      easing: 'ease-out-cubic'
    });
  }, []);

  return (
    <ThemeProvider>
      <Router>
        <ScrollToTop />
        <div className="app-layout-wrapper">
          <Navbar />
          
          <div className="main-content-wrapper">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/jobs" element={<Jobs />} />
              <Route path="/job/:id" element={<JobDetails />} />
              <Route path="/companies" element={<CompanyProfile />} />
              <Route path="/resume-builder" element={<ResumeBuilder />} />
              <Route path="/ai-match" element={<AIJobMatch />} />
              <Route path="/salary-predictor" element={<SalaryPredictor />} />
              <Route path="/dashboard/candidate" element={<CandidateDashboard />} />
              <Route path="/dashboard/employer" element={<EmployerDashboard />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </div>
          
          <Footer />
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;
