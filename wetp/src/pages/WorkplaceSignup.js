import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './WorkplaceLogin.css';

const WorkplaceSignup = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    employeeId: '',
    position: '',
    department: '',
    companyName: '',
    companyId: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // include company fields in signup payload
    const payload = { ...formData };
    fetch('http://127.0.0.1:8000/api/employee/register/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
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
        alert('Signup failed: ' + err.message);
      });
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h1>Employee Signup</h1>
          <p>Create an employee account to access workplace transparency data</p>
        </div>
        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required placeholder="Enter your name" />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required placeholder="Enter email" />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input type="password" id="password" name="password" value={formData.password} onChange={handleChange} required placeholder="Enter password" />
          </div>
          <div className="form-group">
            <label htmlFor="employeeId">Employee ID</label>
            <input type="text" id="employeeId" name="employeeId" value={formData.employeeId} onChange={handleChange} placeholder="Employee ID" />
          </div>
          <div className="form-group">
            <label htmlFor="position">Position</label>
            <input type="text" id="position" name="position" value={formData.position} onChange={handleChange} placeholder="Position" />
          </div>
          <div className="form-group">
            <label htmlFor="department">Department</label>
            <input type="text" id="department" name="department" value={formData.department} onChange={handleChange} placeholder="Department" />
          </div>
          <div className="form-group">
            <label htmlFor="companyName">Company Name</label>
            <input type="text" id="companyName" name="companyName" value={formData.companyName} onChange={handleChange} placeholder="Company Name" />
          </div>
          <div className="form-group">
            <label htmlFor="companyId">Company ID</label>
            <input type="text" id="companyId" name="companyId" value={formData.companyId} onChange={handleChange} placeholder="Company ID" />
          </div>
          <button type="submit" className="login-btn">Sign Up</button>
        </form>
      </div>
    </div>
  );
};

export default WorkplaceSignup;
