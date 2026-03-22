import React from 'react';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo">
          <span className="logo-icon">🛡️</span>
          <span className="logo-text">WETP</span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

