import React from 'react';
import { Link } from 'react-router-dom';
import './Dashboard.css';

const Dashboard = () => {

  const modules = [
    {
      title: 'Workplace Transparency',
      description: 'Monitor pay gaps, promotion patterns, and detect bias in evaluations',
      link: '/workplace/login',
      icon: '💼',
      color: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    },
    {
      title: 'Safety & Support',
      description: 'Safe route mapping, anonymous reporting, and growth tracking',
      link: '/safety/login',
      icon: '🛡️',
      color: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    },
    {
      title: 'Government Transparency',
      description: 'Track fund allocation, scheme utilization, and public accountability',
      link: '/government/login',
      icon: '🏛️',
      color: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    },
  ];

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Welcome to WETP</h1>
        <p className="subtitle">Women-Centric Equity and Transparency Platform</p>
        <p className="description">
          Empowering women through data-driven transparency, accountability, and safety measures
        </p>
      </div>

      <div className="modules-section">
        <h2>Platform Modules</h2>
        <div className="modules-grid">
          {modules.map((module, index) => (
            <Link key={index} to={module.link} className="module-card">
              <div className="module-header" style={{ background: module.color }}>
                <div className="module-icon">{module.icon}</div>
                <h3>{module.title}</h3>
              </div>
              <div className="module-body">
                <p>{module.description}</p>
                <span className="module-link">Explore →</span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <div className="features-section">
        <h2>Key Features</h2>
        <div className="features-grid">
          <div className="feature-item">
            <div className="feature-icon">📊</div>
            <h3>AI-Driven Bias Detection</h3>
            <p>Machine learning algorithms analyze patterns to detect possible bias in evaluations and promotions</p>
          </div>
          <div className="feature-item">
            <div className="feature-icon">🗺️</div>
            <h3>Safety Route Mapping</h3>
            <p>Find the safest routes using luminance and street light data for safer commutes</p>
          </div>
          <div className="feature-item">
            <div className="feature-icon">🔒</div>
            <h3>Anonymous Reporting</h3>
            <p>Report safety concerns and workplace issues anonymously without fear of retaliation</p>
          </div>
          <div className="feature-item">
            <div className="feature-icon">📈</div>
            <h3>Growth Tracking</h3>
            <p>Monitor leadership participation and representation in technical competitions</p>
          </div>
          <div className="feature-item">
            <div className="feature-icon">💳</div>
            <h3>Fund Transparency</h3>
            <p>Real-time tracking of government fund allocation and utilization for women-focused schemes</p>
          </div>
          <div className="feature-item">
            <div className="feature-icon">🔍</div>
            <h3>Audit Trails</h3>
            <p>Tamper-proof audit trails ensure accountability and prevent misuse of authority</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

