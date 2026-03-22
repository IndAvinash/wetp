import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './SafetyLogin.css';

const SafetyLogin = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    iitkEmail: '',
    password: '',
    rollNo: '',
    sex: '',
    programme: '',
    department: ''
  });

  // IIT Kanpur programmes and their departments
  const programmes = {
    'BTech': ['Aerospace Engineering', 'Biological Sciences and Bioengineering', 'Chemical Engineering', 'Civil Engineering', 'Computer Science and Engineering', 'Electrical Engineering', 'Materials Science and Engineering', 'Mechanical Engineering'],
    'MTech': ['Aerospace Engineering', 'Chemical Engineering', 'Civil Engineering', 'Computer Science and Engineering', 'Electrical Engineering', 'Materials Science and Engineering', 'Mechanical Engineering', 'Industrial and Management Engineering'],
    'MSc': ['Chemistry', 'Mathematics', 'Physics', 'Biological Sciences'],
    'MBA': ['Industrial and Management Engineering'],
    'PhD': ['Aerospace Engineering', 'Biological Sciences and Bioengineering', 'Chemical Engineering', 'Civil Engineering', 'Computer Science and Engineering', 'Electrical Engineering', 'Materials Science and Engineering', 'Mechanical Engineering', 'Chemistry', 'Mathematics', 'Physics', 'Industrial and Management Engineering']
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => {
      const newData = { ...prev, [name]: value };
      // Reset department when programme changes
      if (name === 'programme') {
        newData.department = '';
      }
      return newData;
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Send signup request to backend
    const payload = {
      name: formData.name,
      iitkEmail: formData.iitkEmail,
      password: formData.password,
      rollNo: formData.rollNo,
      sex: formData.sex,
      programme: formData.programme,
      department: formData.department,
    };

    fetch('http://127.0.0.1:8000/api/register/', {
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
        // store token and navigate to safety
        localStorage.setItem('token', data.token);
        navigate('/safety', { state: { userData: data.user } });
      })
      .catch((err) => {
        alert('Signup failed: ' + err.message);
      });
  };

  const availableDepartments = formData.programme ? (programmes[formData.programme] || []) : [];

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h1>Safety & Support Login</h1>
          <p>Enter your IIT Kanpur credentials to access the platform</p>
        </div>
        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="Enter your name"
            />
          </div>
          <div className="form-group">
            <label htmlFor="iitkEmail">IITK Email</label>
            <input
              type="email"
              id="iitkEmail"
              name="iitkEmail"
              value={formData.iitkEmail}
              onChange={handleChange}
              required
              placeholder="Enter IITK email (e.g., username@iitk.ac.in)"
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
          <div className="form-group">
            <label htmlFor="rollNo">Roll Number</label>
            <input
              type="text"
              id="rollNo"
              name="rollNo"
              value={formData.rollNo}
              onChange={handleChange}
              required
              placeholder="Enter roll number"
            />
          </div>
          <div className="form-group">
            <label htmlFor="sex">Sex</label>
            <select
              id="sex"
              name="sex"
              value={formData.sex}
              onChange={handleChange}
              required
            >
              <option value="">Select sex</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="programme">Programme</label>
            <select
              id="programme"
              name="programme"
              value={formData.programme}
              onChange={handleChange}
              required
            >
              <option value="">Select programme</option>
              {Object.keys(programmes).map(prog => (
                <option key={prog} value={prog}>{prog}</option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="department">Department</label>
            <select
              id="department"
              name="department"
              value={formData.department}
              onChange={handleChange}
              required
              disabled={!formData.programme}
            >
              <option value="">{formData.programme ? 'Select department' : 'Select programme first'}</option>
              {availableDepartments.map(dept => (
                <option key={dept} value={dept}>{dept}</option>
              ))}
            </select>
          </div>
          <button type="submit" className="login-btn">Login</button>
        </form>
      </div>
    </div>
  );
};

export default SafetyLogin;
