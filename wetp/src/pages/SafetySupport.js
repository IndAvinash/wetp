import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './SafetySupport.css';

const SafetySupport = () => {
  const navigate = useNavigate();
  const [reportType, setReportType] = useState('safety');
  const [showReportForm, setShowReportForm] = useState(false);
  const [routeFrom, setRouteFrom] = useState('');
  const [routeTo, setRouteTo] = useState('');
  const [user, setUser] = useState(null);
  const [loadingUser, setLoadingUser] = useState(true);
  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/safety/login');
  };

  const safetyStats = [
    { label: 'Safe Routes Mapped', value: '450+', icon: '🗺️' },
    { label: 'Safety Reports', value: '1.2K+', icon: '🛡️' },
    { label: 'Counseling Sessions', value: '320+', icon: '💬' },
    { label: 'Active Support Groups', value: '15', icon: '👥' },
  ];

  const safeRoutes = [
    { id: 1, from: 'Main Gate', to: 'Library', safetyScore: 95, distance: '1.2 km', lighting: 'Excellent', crowd: 'High' },
    { id: 2, from: 'Hostel Block A', to: 'Academic Block', safetyScore: 88, distance: '0.8 km', lighting: 'Good', crowd: 'Medium' },
    { id: 3, from: 'Cafeteria', to: 'Sports Complex', safetyScore: 92, distance: '1.5 km', lighting: 'Excellent', crowd: 'High' },
    { id: 4, from: 'Parking Lot', to: 'Main Building', safetyScore: 85, distance: '0.5 km', lighting: 'Good', crowd: 'Low' },
  ];

  const supportResources = [
    { name: 'Crisis Helpline', number: '1800-XXX-XXXX', available: '24/7', icon: '📞' },
    { name: 'Counseling Services', number: '1800-XXX-YYYY', available: 'Mon-Fri 9AM-6PM', icon: '💬' },
    { name: 'Legal Support', number: '1800-XXX-ZZZZ', available: 'Mon-Fri 10AM-5PM', icon: '⚖️' },
    { name: 'Emergency Response', number: '911', available: '24/7', icon: '🚨' },
  ];

  const leadershipStats = [
    { category: 'Technical Competitions', men: 65, women: 35, target: 50 },
    { category: 'Student Council', men: 55, women: 45, target: 50 },
    { category: 'Fest Organizing', men: 60, women: 40, target: 50 },
    { category: 'Club Leadership', men: 58, women: 42, target: 50 },
  ];

  const handleFindRoute = () => {
    if (routeFrom && routeTo) {
      alert(`Finding safest route from ${routeFrom} to ${routeTo}...`);
      // In real app, this would call an API to get route data
    } else {
      alert('Please enter both starting and destination points');
    }
  };

  const handleSubmitReport = (e) => {
    e.preventDefault();
    alert('Your anonymous report has been submitted. Thank you for helping make our community safer.');
    setShowReportForm(false);
  };

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/safety/login');
      return;
    }

    fetch('http://127.0.0.1:8000/api/me/', {
      headers: { 'Authorization': `Token ${token}` }
    })
      .then(async (res) => {
        if (res.status === 401 || res.status === 403) {
          localStorage.removeItem('token');
          navigate('/safety/login');
          return null;
        }
        return res.json();
      })
      .then((data) => {
        if (data) setUser(data);
      })
      .catch(() => {
        localStorage.removeItem('token');
        navigate('/safety/login');
      })
      .finally(() => setLoadingUser(false));
  }, [navigate]);

  return (
    <div className="safety-support">
      <div className="page-header">
        <h1>Safety & Support</h1>
        <p>Safe route mapping, anonymous reporting, and growth tracking for women</p>
      </div>

      {loadingUser ? (
        <div style={{ padding: '1rem' }}>Loading...</div>
      ) : user ? (
        <div className="user-header" style={{ padding: '1rem', border: '1px solid #eee', borderRadius: 6, margin: '0 0 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <strong>{user.name || user.email}</strong>
            <div style={{ fontSize: 14, color: '#555' }}>{user.email} {user.rollNo ? `• Roll: ${user.rollNo}` : ''}</div>
            <div style={{ fontSize: 13, color: '#666' }}>{user.programme ? `${user.programme} • ${user.department}` : ''}</div>
          </div>
          <div>
            <button onClick={handleLogout} style={{ padding: '8px 12px', background: '#d9534f', color: '#fff', border: 'none', borderRadius: 4, cursor: 'pointer' }}>
              Logout
            </button>
          </div>
        </div>
      ) : null}

      <div className="safety-stats">
        {safetyStats.map((stat, idx) => (
          <div key={idx} className="safety-stat-card">
            <div className="stat-icon">{stat.icon}</div>
            <div className="stat-value">{stat.value}</div>
            <div className="stat-label">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="safety-sections">
        {/* Route Safety Section */}
        <section className="safety-section">
          <h2>🗺️ Campus Safety Route Finder</h2>
          <p className="section-description">Find the safest routes using luminance and street light data</p>
          
          <div className="route-finder">
            <div className="route-inputs">
              <div className="input-group">
                <label>From</label>
                <input
                  type="text"
                  placeholder="Enter starting point"
                  value={routeFrom}
                  onChange={(e) => setRouteFrom(e.target.value)}
                />
              </div>
              <div className="input-group">
                <label>To</label>
                <input
                  type="text"
                  placeholder="Enter destination"
                  value={routeTo}
                  onChange={(e) => setRouteTo(e.target.value)}
                />
              </div>
              <button className="find-route-btn" onClick={handleFindRoute}>
                Find Safest Route
              </button>
            </div>
          </div>

          <div className="safe-routes-list">
            <h3>Popular Safe Routes</h3>
            <div className="routes-grid">
              {safeRoutes.map(route => (
                <div key={route.id} className="route-card">
                  <div className="route-header">
                    <span className="route-path">{route.from} → {route.to}</span>
                    <span className={`safety-score score-${Math.floor(route.safetyScore / 20)}`}>
                      {route.safetyScore}% Safe
                    </span>
                  </div>
                  <div className="route-details">
                    <div className="detail-item">
                      <span className="detail-label">Distance:</span>
                      <span className="detail-value">{route.distance}</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-label">Lighting:</span>
                      <span className="detail-value">{route.lighting}</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-label">Crowd Level:</span>
                      <span className="detail-value">{route.crowd}</span>
                    </div>
                  </div>
                  <button className="view-route-btn">View on Map</button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Anonymous Reporting Section */}
        <section className="safety-section">
          <h2>🔒 Anonymous Safety Reporting</h2>
          <p className="section-description">Report safety concerns, harassment, or workplace issues anonymously</p>
          
          {!showReportForm ? (
            <div className="report-options">
              <button 
                className={`report-type-btn ${reportType === 'safety' ? 'active' : ''}`}
                onClick={() => setReportType('safety')}
              >
                🛡️ Safety Concern
              </button>
              <button 
                className={`report-type-btn ${reportType === 'harassment' ? 'active' : ''}`}
                onClick={() => setReportType('harassment')}
              >
                ⚠️ Harassment
              </button>
              <button 
                className={`report-type-btn ${reportType === 'workplace' ? 'active' : ''}`}
                onClick={() => setReportType('workplace')}
              >
                💼 Workplace Issue
              </button>
              <button 
                className={`report-type-btn ${reportType === 'other' ? 'active' : ''}`}
                onClick={() => setReportType('other')}
              >
                📝 Other
              </button>
              <button className="submit-report-btn" onClick={() => setShowReportForm(true)}>
                Create Anonymous Report
              </button>
            </div>
          ) : (
            <form className="report-form" onSubmit={handleSubmitReport}>
              <div className="form-group">
                <label>Report Type</label>
                <select value={reportType} onChange={(e) => setReportType(e.target.value)}>
                  <option value="safety">Safety Concern</option>
                  <option value="harassment">Harassment</option>
                  <option value="workplace">Workplace Issue</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div className="form-group">
                <label>Location (Optional)</label>
                <input type="text" placeholder="Where did this occur?" />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea 
                  rows="5" 
                  placeholder="Describe the incident or concern (all information is anonymous)"
                  required
                />
              </div>
              <div className="form-group">
                <label>Date & Time (Optional)</label>
                <input type="datetime-local" />
              </div>
              <div className="form-actions">
                <button type="button" className="cancel-btn" onClick={() => setShowReportForm(false)}>
                  Cancel
                </button>
                <button type="submit" className="submit-btn">
                  Submit Anonymously
                </button>
              </div>
            </form>
          )}
        </section>

        {/* Support Resources Section */}
        <section className="safety-section">
          <h2>💬 Support Resources</h2>
          <p className="section-description">Get help when you need it - counseling, legal support, and emergency services</p>
          
          <div className="support-resources">
            {supportResources.map((resource, idx) => (
              <div key={idx} className="resource-card">
                <div className="resource-icon">{resource.icon}</div>
                <h3>{resource.name}</h3>
                <p className="resource-number">{resource.number}</p>
                <p className="resource-available">{resource.available}</p>
                <button className="call-btn">Call Now</button>
              </div>
            ))}
          </div>

          <div className="counseling-section">
            <h3>📞 Schedule Counseling Session</h3>
            <p>Book an anonymous counseling session with our trained professionals</p>
            <button className="schedule-btn">Schedule Session</button>
          </div>
        </section>

        {/* Leadership Participation Tracking */}
        <section className="safety-section">
          <h2>📈 Leadership Participation Tracking</h2>
          <p className="section-description">Monitor women's representation in clubs, fests, councils, and technical competitions</p>
          
          <div className="leadership-stats">
            {leadershipStats.map((stat, idx) => {
              const womenPercentage = (stat.women / (stat.men + stat.women)) * 100;
              return (
                <div key={idx} className="leadership-card">
                  <h3>{stat.category}</h3>
                  <div className="participation-bar">
                    <div className="bar-labels">
                      <span>Men: {stat.men}%</span>
                      <span>Women: {stat.women}%</span>
                    </div>
                    <div className="bar-container">
                      <div className="bar-men" style={{ width: `${stat.men}%` }}></div>
                      <div className="bar-women" style={{ width: `${stat.women}%` }}></div>
                    </div>
                    <div className="bar-target">
                      Target: {stat.target}% women participation
                    </div>
                    {womenPercentage < stat.target && (
                      <div className="gap-alert">
                        ⚠️ {Math.abs(womenPercentage - stat.target).toFixed(1)}% below target
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};

export default SafetySupport;

