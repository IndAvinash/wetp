import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './SafetyLogin.css';

const SafetySignin = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    iitkEmail: '',
    password: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    fetch('http://127.0.0.1:8000/api/login/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ iitkEmail: formData.iitkEmail, password: formData.password }),
    })
      .then(async (res) => {
        if (!res.ok) {
          const err = await res.json();
          throw new Error(err.detail || JSON.stringify(err));
        }
        return res.json();
      })
      .then((data) => {
        localStorage.setItem('token', data.token);
        navigate('/safety', { state: { userData: data.user } });
      })
      .catch((err) => {
        alert('Login failed: ' + err.message);
      });
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h1>Safety & Support Login</h1>
          <p>Login using your IIT Kanpur email</p>
        </div>
        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="iitkEmail">IITK Email</label>
            <input
              type="email"
              id="iitkEmail"
              name="iitkEmail"
              value={formData.iitkEmail}
              onChange={handleChange}
              required
              placeholder="Enter IITK email"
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
          <button type="button" className="login-btn" style={{marginLeft: '8px', background: '#6c757d'}} onClick={() => navigate('/safety/signup')}>
            Sign Up
          </button>
        </form>
      </div>
    </div>
  );
};

export default SafetySignin;
