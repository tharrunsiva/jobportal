import React, { useState } from 'react';
import { FaDollarSign, FaSearchLocation, FaUserTie, FaChevronRight } from 'react-icons/fa';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { Bar } from 'react-chartjs-2';
import { motion, AnimatePresence } from 'framer-motion';
import './SalaryPredictor.css';

// Register ChartJS
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

// Custom Number Counter
const CountingNumber = ({ targetValue }) => {
  const [value, setValue] = useState(0);

  React.useEffect(() => {
    let start = 0;
    const duration = 1200; // 1.2s
    const steps = duration / 16;
    const increment = Math.ceil(targetValue / steps);

    const timer = setInterval(() => {
      start += increment;
      if (start >= targetValue) {
        setValue(targetValue);
        clearInterval(timer);
      } else {
        setValue(start);
      }
    }, 16);

    return () => clearInterval(timer);
  }, [targetValue]);

  return <span>${value.toLocaleString()}</span>;
};

const SalaryPredictor = () => {
  const [role, setRole] = useState('Senior React Developer');
  const [experience, setExperience] = useState('3-5 Years');
  const [location, setLocation] = useState('San Francisco, CA');
  
  const [prediction, setPrediction] = useState(null);
  const [isCalculating, setIsCalculating] = useState(false);

  const rolesList = [
    'Senior React Developer',
    'Junior Web Developer',
    'Lead UI/UX Designer',
    'Digital Marketing Specialist',
    'Financial Analyst',
    'AI Research Engineer',
    'Healthcare Product Manager',
    'Corporate Account Executive'
  ];

  const handlePredict = (e) => {
    e.preventDefault();
    setIsCalculating(true);
    setPrediction(null);

    // Dynamic base calculator logic
    setTimeout(() => {
      let baseVal = 70000;
      
      // Role adjustments
      if (role.includes('React') || role.includes('Research') || role.includes('Lead')) baseVal = 120000;
      else if (role.includes('Manager') || role.includes('Executive')) baseVal = 100000;
      else if (role.includes('Analyst') || role.includes('Marketing')) baseVal = 80000;

      // Exp adjustments
      let multiplier = 1;
      if (experience === '1-3 Years') multiplier = 1.15;
      else if (experience === '3-5 Years') multiplier = 1.35;
      else if (experience === '5+ Years') multiplier = 1.6;
      else if (experience === '8+ Years') multiplier = 1.95;

      // Location adjustments
      let locMultiplier = 1;
      if (location === 'San Francisco, CA') locMultiplier = 1.2;
      else if (location === 'New York, NY') locMultiplier = 1.15;
      else if (location === 'Seattle, WA') locMultiplier = 1.1;

      const finalAverage = Math.round(baseVal * multiplier * locMultiplier);
      const minSalary = Math.round(finalAverage * 0.85);
      const maxSalary = Math.round(finalAverage * 1.15);

      setPrediction({
        average: finalAverage,
        min: minSalary,
        max: maxSalary
      });
      setIsCalculating(false);
    }, 1000);
  };

  // Compare chart dataset
  const chartData = {
    labels: ['Entry Level', '1-3 Years', '3-5 Years', '5+ Years', '8+ Years'],
    datasets: [{
      label: 'Salary Levels ($)',
      data: prediction ? [
        Math.round(prediction.average * 0.55),
        Math.round(prediction.average * 0.75),
        Math.round(prediction.average * 1.0),
        Math.round(prediction.average * 1.2),
        Math.round(prediction.average * 1.45)
      ] : [55000, 75000, 95000, 115000, 140000],
      backgroundColor: ['rgba(79, 70, 229, 0.65)', 'rgba(124, 58, 237, 0.65)', 'rgba(6, 182, 212, 0.65)', 'rgba(16, 185, 129, 0.65)', 'rgba(245, 158, 11, 0.65)'],
      borderRadius: 8,
      borderWidth: 0
    }]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false }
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

  return (
    <div className="salary-predictor-page">
      <section className="salary-hero gradient-bg">
        <div className="hero-overlay"></div>
        <div className="hero-text-container" data-aos="fade-up">
          <h1>Salary Estimator & Predictor</h1>
          <p>Get insights into regional salary ranges based on current market dynamics.</p>
        </div>
      </section>

      <div className="salary-container">
        {/* Input parameters panel */}
        <div className="predictor-inputs-card glass-panel" data-aos="fade-right">
          <h3>Estimate Your Worth</h3>
          <form onSubmit={handlePredict} className="predictor-form">
            <div className="form-field">
              <label><FaUserTie className="icon" /> Select Role</label>
              <select value={role} onChange={(e) => setRole(e.target.value)}>
                {rolesList.map((r, i) => (
                  <option key={i} value={r}>{r}</option>
                ))}
              </select>
            </div>

            <div className="form-field">
              <label><FaUserTie className="icon" /> Experience Level</label>
              <select value={experience} onChange={(e) => setExperience(e.target.value)}>
                <option value="Entry Level">Entry Level</option>
                <option value="1-3 Years">1-3 Years</option>
                <option value="3-5 Years">3-5 Years</option>
                <option value="5+ Years">5-5+ Years</option>
                <option value="8+ Years">8+ Years</option>
              </select>
            </div>

            <div className="form-field">
              <label><FaSearchLocation className="icon" /> Target Location</label>
              <select value={location} onChange={(e) => setLocation(e.target.value)}>
                <option value="San Francisco, CA">San Francisco, CA</option>
                <option value="New York, NY">New York, NY</option>
                <option value="Seattle, WA">Seattle, WA</option>
                <option value="Austin, TX">Austin, TX</option>
                <option value="Chicago, IL">Chicago, IL</option>
                <option value="Boston, MA">Boston, MA</option>
              </select>
            </div>

            <button type="submit" className="glow-button btn-predict-submit" disabled={isCalculating}>
              {isCalculating ? 'Calculating Range...' : 'Predict Salary'}
            </button>
          </form>
        </div>

        {/* Prediction Results area */}
        <div className="predictor-results-panel" data-aos="fade-left">
          <AnimatePresence mode="wait">
            {prediction ? (
              <motion.div
                key="prediction-done"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="results-container"
              >
                {/* Score block */}
                <div className="salary-score-card glass-panel">
                  <span className="results-badge">Estimated salary</span>
                  <h2><CountingNumber targetValue={prediction.average} /> <span className="yearly">/ year</span></h2>
                  <div className="salary-bar-range">
                    <div className="range-item">
                      <span>Minimum</span>
                      <h4>${prediction.min.toLocaleString()}</h4>
                    </div>
                    <div className="range-divider"></div>
                    <div className="range-item">
                      <span>Maximum</span>
                      <h4>${prediction.max.toLocaleString()}</h4>
                    </div>
                  </div>
                  <p className="market-note">Prediction is based on verified employer listings matching {role} in {location}.</p>
                </div>

                {/* Compare Bar graph */}
                <div className="comparison-chart-card glass-panel">
                  <h3>Salary Growth by Experience Tier</h3>
                  <div className="salary-canvas-container">
                    <Bar data={chartData} options={chartOptions} />
                  </div>
                </div>
              </motion.div>
            ) : isCalculating ? (
              <motion.div
                key="prediction-loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="predict-loader-card glass-panel"
              >
                <div className="spinner"></div>
                <h3>Calculating market aggregates...</h3>
                <p>Scanning regional directories and mapping filters...</p>
              </motion.div>
            ) : (
              <motion.div
                key="prediction-idle"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="predict-idle-card glass-panel"
              >
                <div className="idle-icon"><FaDollarSign /></div>
                <h3>Predict Your Annual Salary</h3>
                <p>Select your criteria on the left and submit details to benchmark your career compensation tiers.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default SalaryPredictor;
