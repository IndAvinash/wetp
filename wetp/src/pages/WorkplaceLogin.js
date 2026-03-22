import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './WorkplaceLogin.css';

const WorkplaceLogin = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // call employee login endpoint
    fetch('http://127.0.0.1:8000/api/employee/login/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: formData.email, password: formData.password }),
    })
      .then(async (res) => {
        if (!res.ok) {
          const err = await res.json();
          throw new Error(err.detail || JSON.stringify(err));
        }
        return res.json();
      })
      .then((data) => {
        localStorage.setItem('employee_token', data.token);
        navigate('/workplace', { state: { employeeData: data.employee } });
      })
      .catch((err) => {
        alert('Login failed: ' + err.message);
      });
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h1>Workplace Transparency Login</h1>
          <p>Enter your company credentials to access your data</p>
        </div>
        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input
              type="text"
              id="username"
              name="username"
              value={formData.username}
              onChange={handleChange}
              required
              placeholder="Enter username"
            />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="Enter email address"
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              placeholder="Enter password"
            />
          </div>
          <button type="submit" className="login-btn">Login</button>
          <button type="button" className="login-btn" style={{marginLeft: '8px', background: '#6c757d'}} onClick={() => navigate('/workplace/signup')}>
            Sign Up
          </button>
        </form>
      </div>
    </div>
  );
};

export default WorkplaceLogin;
