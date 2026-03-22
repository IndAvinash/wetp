import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import './GovernmentTransparency.css';

const GovernmentTransparency = () => {

  // Sample data - in real app, this would come from API
  const fundAllocationData = [
    { scheme: 'Education', allocated: 50000000, utilized: 42000000, utilization: 84 },
    { scheme: 'Employment', allocated: 75000000, utilized: 68000000, utilization: 91 },
    { scheme: 'Safety', allocated: 30000000, utilized: 25000000, utilization: 83 },
    { scheme: 'Welfare', allocated: 60000000, utilized: 55000000, utilization: 92 },
    { scheme: 'Healthcare', allocated: 40000000, utilized: 35000000, utilization: 88 },
  ];

  const schemeTrends = [
    { month: 'Jan', allocated: 45000000, utilized: 38000000 },
    { month: 'Feb', allocated: 48000000, utilized: 42000000 },
    { month: 'Mar', allocated: 52000000, utilized: 46000000 },
    { month: 'Apr', allocated: 55000000, utilized: 50000000 },
    { month: 'May', allocated: 58000000, utilized: 53000000 },
    { month: 'Jun', allocated: 60000000, utilized: 55000000 },
  ];

  const schemeDistribution = [
    { name: 'Education', value: 25, color: '#667eea' },
    { name: 'Employment', value: 30, color: '#764ba2' },
    { name: 'Safety', value: 12, color: '#f093fb' },
    { name: 'Welfare', value: 24, color: '#f5576c' },
    { name: 'Healthcare', value: 9, color: '#4facfe' },
  ];

  const auditTrail = [
    { id: 1, date: '2024-01-15', action: 'Fund Allocation', scheme: 'Education', amount: '₹50,00,000', officer: 'Officer A', status: 'Approved' },
    { id: 2, date: '2024-01-20', action: 'Fund Utilization', scheme: 'Employment', amount: '₹25,00,000', officer: 'Officer B', status: 'Approved' },
    { id: 3, date: '2024-02-01', action: 'Fund Allocation', scheme: 'Safety', amount: '₹30,00,000', officer: 'Officer C', status: 'Pending' },
    { id: 4, date: '2024-02-10', action: 'Fund Utilization', scheme: 'Welfare', amount: '₹15,00,000', officer: 'Officer D', status: 'Approved' },
    { id: 5, date: '2024-02-15', action: 'Fund Allocation', scheme: 'Healthcare', amount: '₹40,00,000', officer: 'Officer E', status: 'Approved' },
  ];

  const schemeDetails = [
    {
      name: 'Women Education Scholarship',
      category: 'Education',
      allocated: '₹50,00,000',
      utilized: '₹42,00,000',
      beneficiaries: '1,250',
      status: 'Active',
      description: 'Scholarship program for women pursuing higher education',
    },
    {
      name: 'Skill Development Program',
      category: 'Employment',
      allocated: '₹75,00,000',
      utilized: '₹68,00,000',
      beneficiaries: '2,100',
      status: 'Active',
      description: 'Vocational training and skill development for women',
    },
    {
      name: 'Safety Infrastructure',
      category: 'Safety',
      allocated: '₹30,00,000',
      utilized: '₹25,00,000',
      beneficiaries: '15 locations',
      status: 'Active',
      description: 'Installation of street lights and safety infrastructure',
    },
    {
      name: 'Maternity Support Scheme',
      category: 'Welfare',
      allocated: '₹60,00,000',
      utilized: '₹55,00,000',
      beneficiaries: '3,200',
      status: 'Active',
      description: 'Financial support for pregnant women and new mothers',
    },
  ];

  const totalAllocated = fundAllocationData.reduce((sum, item) => sum + item.allocated, 0);
  const totalUtilized = fundAllocationData.reduce((sum, item) => sum + item.utilized, 0);
  const overallUtilization = ((totalUtilized / totalAllocated) * 100).toFixed(1);

  return (
    <div className="government-transparency">
      <div className="page-header">
        <h1>Government & Public Transparency</h1>
        <p>Track fund allocation, scheme utilization, and ensure public accountability</p>
      </div>

      <div className="overview-cards">
        <div className="overview-card">
          <div className="card-icon">💰</div>
          <div className="card-content">
            <div className="card-label">Total Allocated</div>
            <div className="card-value">₹{totalAllocated.toLocaleString('en-IN')}</div>
          </div>
        </div>
        <div className="overview-card">
          <div className="card-icon">✅</div>
          <div className="card-content">
            <div className="card-label">Total Utilized</div>
            <div className="card-value">₹{totalUtilized.toLocaleString('en-IN')}</div>
          </div>
        </div>
        <div className="overview-card">
          <div className="card-icon">📊</div>
          <div className="card-content">
            <div className="card-label">Overall Utilization</div>
            <div className="card-value">{overallUtilization}%</div>
          </div>
        </div>
        <div className="overview-card">
          <div className="card-icon">👥</div>
          <div className="card-content">
            <div className="card-label">Total Beneficiaries</div>
            <div className="card-value">6,550+</div>
          </div>
        </div>
        <div className="overview-card">
          <div className="card-icon">💰</div>
          <div className="card-content">
            <div className="card-label">Funds Tracked</div>
            <div className="card-value">₹2.5Cr</div>
          </div>
        </div>
      </div>

      <div className="transparency-sections">
        {/* Fund Allocation Section */}
        <section className="transparency-section">
          <h2>💰 Fund Allocation & Utilization</h2>
          <p className="section-description">Real-time tracking of fund allocation and utilization across women-focused schemes</p>
          
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={400}>
              <BarChart data={fundAllocationData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="scheme" />
                <YAxis />
                <Tooltip 
                  formatter={(value) => `₹${value.toLocaleString('en-IN')}`}
                />
                <Legend />
                <Bar dataKey="allocated" fill="#667eea" name="Allocated" />
                <Bar dataKey="utilized" fill="#43e97b" name="Utilized" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="utilization-table">
            <table>
              <thead>
                <tr>
                  <th>Scheme Category</th>
                  <th>Allocated</th>
                  <th>Utilized</th>
                  <th>Utilization %</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {fundAllocationData.map((scheme, idx) => (
                  <tr key={idx}>
                    <td>{scheme.scheme}</td>
                    <td>₹{scheme.allocated.toLocaleString('en-IN')}</td>
                    <td>₹{scheme.utilized.toLocaleString('en-IN')}</td>
                    <td>
                      <div className="utilization-bar-container">
                        <div 
                          className={`utilization-bar ${scheme.utilization >= 90 ? 'high' : scheme.utilization >= 80 ? 'medium' : 'low'}`}
                          style={{ width: `${scheme.utilization}%` }}
                        ></div>
                        <span className="utilization-text">{scheme.utilization}%</span>
                      </div>
                    </td>
                    <td>
                      <span className={`status-badge ${scheme.utilization >= 90 ? 'excellent' : scheme.utilization >= 80 ? 'good' : 'needs-attention'}`}>
                        {scheme.utilization >= 90 ? 'Excellent' : scheme.utilization >= 80 ? 'Good' : 'Needs Attention'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Scheme Trends Section */}
        <section className="transparency-section">
          <h2>📈 Fund Utilization Trends</h2>
          <p className="section-description">Monthly trends in fund allocation and utilization</p>
          
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={400}>
              <LineChart data={schemeTrends}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip 
                  formatter={(value) => `₹${value.toLocaleString('en-IN')}`}
                />
                <Legend />
                <Line type="monotone" dataKey="allocated" stroke="#667eea" strokeWidth={3} name="Allocated" />
                <Line type="monotone" dataKey="utilized" stroke="#43e97b" strokeWidth={3} name="Utilized" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </section>

        {/* Scheme Distribution Section */}
        <section className="transparency-section">
          <h2>📊 Scheme Distribution</h2>
          <p className="section-description">Distribution of funds across different scheme categories</p>
          
          <div className="distribution-container">
            <div className="pie-chart-container">
              <ResponsiveContainer width="100%" height={400}>
                <PieChart>
                  <Pie
                    data={schemeDistribution}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    outerRadius={150}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {schemeDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </section>

        {/* Scheme Details Section */}
        <section className="transparency-section">
          <h2>📋 Scheme Details</h2>
          <p className="section-description">Detailed information about each women-focused scheme</p>
          
          <div className="schemes-grid">
            {schemeDetails.map((scheme, idx) => (
              <div key={idx} className="scheme-card">
                <div className="scheme-header">
                  <h3>{scheme.name}</h3>
                  <span className={`scheme-status ${scheme.status.toLowerCase()}`}>
                    {scheme.status}
                  </span>
                </div>
                <div className="scheme-category">{scheme.category}</div>
                <p className="scheme-description">{scheme.description}</p>
                <div className="scheme-stats">
                  <div className="scheme-stat">
                    <span className="stat-label">Allocated:</span>
                    <span className="stat-value">{scheme.allocated}</span>
                  </div>
                  <div className="scheme-stat">
                    <span className="stat-label">Utilized:</span>
                    <span className="stat-value">{scheme.utilized}</span>
                  </div>
                  <div className="scheme-stat">
                    <span className="stat-label">Beneficiaries:</span>
                    <span className="stat-value">{scheme.beneficiaries}</span>
                  </div>
                </div>
                <button className="view-details-btn">View Full Details</button>
              </div>
            ))}
          </div>
        </section>

        {/* Audit Trail Section */}
        <section className="transparency-section">
          <h2>🔍 Tamper-Proof Audit Trail</h2>
          <p className="section-description">Complete transaction history ensuring accountability and preventing misuse</p>
          
          <div className="audit-trail">
            <div className="audit-filters">
              <select className="filter-select">
                <option value="all">All Actions</option>
                <option value="allocation">Fund Allocation</option>
                <option value="utilization">Fund Utilization</option>
              </select>
              <select className="filter-select">
                <option value="all">All Schemes</option>
                <option value="education">Education</option>
                <option value="employment">Employment</option>
                <option value="safety">Safety</option>
                <option value="welfare">Welfare</option>
              </select>
            </div>
            <div className="audit-table-container">
              <table className="audit-table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Action</th>
                    <th>Scheme</th>
                    <th>Amount</th>
                    <th>Officer</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {auditTrail.map(entry => (
                    <tr key={entry.id}>
                      <td>{entry.date}</td>
                      <td>
                        <span className={`action-badge ${entry.action.includes('Allocation') ? 'allocation' : 'utilization'}`}>
                          {entry.action}
                        </span>
                      </td>
                      <td>{entry.scheme}</td>
                      <td className="amount-cell">{entry.amount}</td>
                      <td>{entry.officer}</td>
                      <td>
                        <span className={`status-badge ${entry.status.toLowerCase()}`}>
                          {entry.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Public Access Section */}
        <section className="transparency-section">
          <h2>🌐 Public Access Dashboard</h2>
          <p className="section-description">Download reports, request information, and access public data</p>
          
          <div className="public-access-actions">
            <div className="access-card">
              <div className="access-icon">📥</div>
              <h3>Download Reports</h3>
              <p>Download detailed reports on fund allocation and utilization</p>
              <button className="access-btn">Download PDF</button>
            </div>
            <div className="access-card">
              <div className="access-icon">📋</div>
              <h3>RTI Requests</h3>
              <p>Submit Right to Information requests for scheme details</p>
              <button className="access-btn">Submit RTI</button>
            </div>
            <div className="access-card">
              <div className="access-icon">🔔</div>
              <h3>Get Notifications</h3>
              <p>Subscribe to updates on fund allocation and scheme announcements</p>
              <button className="access-btn">Subscribe</button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default GovernmentTransparency;

