import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import './WorkplaceTransparency.css';

const WorkplaceTransparency = () => {
  const [selectedMetric, setSelectedMetric] = useState('payGap');
  const [employee, setEmployee] = useState(null);
  const [loadingEmployee, setLoadingEmployee] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('employee_token');
    if (!token) {
      navigate('/workplace/login');
      return;
    }
    fetch('http://127.0.0.1:8000/api/employee/me/', {
      headers: { 'Authorization': `Token ${token}` }
    })
      .then(async (res) => {
        if (res.status === 401 || res.status === 403) {
          localStorage.removeItem('employee_token');
          navigate('/workplace/login');
          return null;
        }
        return res.json();
      })
      .then((data) => {
        if (data) setEmployee(data);
      })
      .catch(() => {
        localStorage.removeItem('employee_token');
        navigate('/workplace/login');
      })
      .finally(() => setLoadingEmployee(false));
  }, [navigate]);

  // Sample data - in real app, this would come from API
  const payGapData = [
    { department: 'Engineering', men: 85000, women: 72000, gap: 15.3 },
    { department: 'Marketing', men: 65000, women: 62000, gap: 4.6 },
    { department: 'HR', men: 60000, women: 58000, gap: 3.3 },
    { department: 'Sales', men: 70000, women: 65000, gap: 7.1 },
    { department: 'Finance', men: 75000, women: 70000, gap: 6.7 },
  ];

  const promotionData = [
    { year: '2021', men: 45, women: 32 },
    { year: '2022', men: 52, women: 38 },
    { year: '2023', men: 48, women: 42 },
    { year: '2024', men: 55, women: 48 },
  ];

  const biasDetectionData = [
    { name: 'Possible Bias', value: 23, color: '#f5576c' },
    { name: 'No Bias Detected', value: 177, color: '#43e97b' },
  ];

  const evaluationScoreData = [
    { category: 'Performance', men: 4.2, women: 4.1 },
    { category: 'Leadership', men: 4.0, women: 3.8 },
    { category: 'Innovation', men: 4.1, women: 3.9 },
    { category: 'Collaboration', men: 4.3, women: 4.4 },
  ];

  const biasAlerts = [
    { id: 1, type: 'Pay Gap', department: 'Engineering', severity: 'High', description: '15.3% pay gap detected in Engineering department' },
    { id: 2, type: 'Promotion Pattern', department: 'Sales', severity: 'Medium', description: 'Disproportionate promotion rates observed' },
    { id: 3, type: 'Evaluation Bias', department: 'Marketing', severity: 'Low', description: 'Language patterns in feedback suggest possible bias' },
  ];

  const stats = [
    { label: 'Organizations Monitored', value: '150+', icon: '🏢', color: '#667eea' },
    { label: 'Bias Cases Detected', value: '23', icon: '⚠️', color: '#f093fb' },
  ];

  return (
    <div className="workplace-transparency">
      <div className="page-header">
        <h1>Workplace Transparency & Accountability</h1>
        <p>Monitor pay gaps, promotion patterns, and detect bias in evaluations</p>
      </div>

      {loadingEmployee ? (
        <div style={{ padding: '1rem' }}>Loading...</div>
      ) : employee ? (
        <div className="user-header" style={{ padding: '1rem', border: '1px solid #eee', borderRadius: 6, margin: '0 0 16px' }}>
          <strong>{employee.name || employee.email}</strong>
          <div style={{ fontSize: 14, color: '#555' }}>{employee.email} {employee.employeeId ? `• ID: ${employee.employeeId}` : ''}</div>
          <div style={{ fontSize: 13, color: '#666' }}>{employee.position ? `${employee.position} • ${employee.department}` : ''}</div>
        </div>
      ) : null}

      <div className="stats-grid">
        {stats.map((stat, index) => (
          <div key={index} className="stat-card" style={{ borderTopColor: stat.color }}>
            <div className="stat-icon">{stat.icon}</div>
            <div className="stat-value">{stat.value}</div>
            <div className="stat-label">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="metrics-tabs">
        <button 
          className={`tab ${selectedMetric === 'payGap' ? 'active' : ''}`}
          onClick={() => setSelectedMetric('payGap')}
        >
          Pay Gap Analysis
        </button>
        <button 
          className={`tab ${selectedMetric === 'promotions' ? 'active' : ''}`}
          onClick={() => setSelectedMetric('promotions')}
        >
          Promotion Patterns
        </button>
        <button 
          className={`tab ${selectedMetric === 'bias' ? 'active' : ''}`}
          onClick={() => setSelectedMetric('bias')}
        >
          Bias Detection
        </button>
        <button 
          className={`tab ${selectedMetric === 'evaluations' ? 'active' : ''}`}
          onClick={() => setSelectedMetric('evaluations')}
        >
          Evaluation Scores
        </button>
      </div>

      <div className="metrics-content">
        {selectedMetric === 'payGap' && (
          <div className="metric-section">
            <h2>Pay Gap Analysis by Department</h2>
            <div className="chart-container">
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={payGapData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="department" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="men" fill="#667eea" name="Men Average Salary" />
                  <Bar dataKey="women" fill="#f093fb" name="Women Average Salary" />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="pay-gap-table">
              <table>
                <thead>
                  <tr>
                    <th>Department</th>
                    <th>Men Avg Salary</th>
                    <th>Women Avg Salary</th>
                    <th>Gap %</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {payGapData.map((dept, idx) => (
                    <tr key={idx}>
                      <td>{dept.department}</td>
                      <td>₹{dept.men.toLocaleString()}</td>
                      <td>₹{dept.women.toLocaleString()}</td>
                      <td>{dept.gap}%</td>
                      <td>
                        <span className={`status-badge ${dept.gap > 10 ? 'high' : dept.gap > 5 ? 'medium' : 'low'}`}>
                          {dept.gap > 10 ? 'High Gap' : dept.gap > 5 ? 'Medium Gap' : 'Low Gap'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {selectedMetric === 'promotions' && (
          <div className="metric-section">
            <h2>Promotion Trends Over Time</h2>
            <div className="chart-container">
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={promotionData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="year" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="men" stroke="#667eea" strokeWidth={3} name="Men Promotions" />
                  <Line type="monotone" dataKey="women" stroke="#f093fb" strokeWidth={3} name="Women Promotions" />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="insights-box">
              <h3>📊 Insights</h3>
              <p>Promotion rates for women have been steadily increasing, showing positive progress. However, there's still a gap that needs attention.</p>
            </div>
          </div>
        )}

        {selectedMetric === 'bias' && (
          <div className="metric-section">
            <h2>AI-Driven Bias Detection</h2>
            <div className="bias-overview">
              <div className="bias-chart">
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={biasDetectionData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                      outerRadius={120}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {biasDetectionData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="bias-alerts">
                <h3>⚠️ Possible Bias Alerts</h3>
                {biasAlerts.map(alert => (
                  <div key={alert.id} className={`alert-card ${alert.severity.toLowerCase()}`}>
                    <div className="alert-header">
                      <span className="alert-type">{alert.type}</span>
                      <span className={`alert-severity ${alert.severity.toLowerCase()}`}>
                        {alert.severity}
                      </span>
                    </div>
                    <p className="alert-department">Department: {alert.department}</p>
                    <p className="alert-description">{alert.description}</p>
                    <button className="review-btn">Review Details</button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {selectedMetric === 'evaluations' && (
          <div className="metric-section">
            <h2>Evaluation Score Distribution</h2>
            <div className="chart-container">
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={evaluationScoreData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="category" />
                  <YAxis domain={[0, 5]} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="men" fill="#667eea" name="Men Average Score" />
                  <Bar dataKey="women" fill="#f093fb" name="Women Average Score" />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="insights-box">
              <h3>📊 Analysis</h3>
              <p>Evaluation scores are relatively balanced across categories. Women show slightly higher scores in collaboration, while men score higher in leadership and innovation categories.</p>
            </div>
          </div>
        )}
      </div>

      <div className="action-section">
        <h2>Take Action</h2>
        <div className="action-cards">
          <div className="action-card">
            <div className="action-icon">📝</div>
            <h3>Contest Decision</h3>
            <p>Submit evidence to contest a performance evaluation or promotion decision</p>
            <button className="action-btn">Contest Now</button>
          </div>
          <div className="action-card">
            <div className="action-icon">📊</div>
            <h3>Request Analysis</h3>
            <p>Request a detailed bias analysis for your department or team</p>
            <button className="action-btn">Request</button>
          </div>
          <div className="action-card">
            <div className="action-icon">🔔</div>
            <h3>Set Alerts</h3>
            <p>Get notified when bias patterns are detected in your organization</p>
            <button className="action-btn">Configure</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorkplaceTransparency;

