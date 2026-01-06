import React from 'react';
import Navbar from './Navbar';
import './Layout.css';

const Layout = ({ children }) => {
  return (
    <div className="layout">
      <Navbar />
      <main className="main-content">
        {children}
      </main>
      <footer className="footer">
        <div className="footer-content">
          <p>&copy; 2024 WETP - Women-Centric Equity and Transparency Platform</p>
          <p>Empowering women through transparency and accountability</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;

