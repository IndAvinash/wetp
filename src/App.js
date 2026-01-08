import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import WorkplaceLogin from './pages/WorkplaceLogin';
import WorkplaceTransparency from './pages/WorkplaceTransparency';
import SafetyLogin from './pages/SafetyLogin';
import SafetySupport from './pages/SafetySupport';
import GovernmentLogin from './pages/GovernmentLogin';
import GovernmentTransparency from './pages/GovernmentTransparency';
import './App.css';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/workplace/login" element={<WorkplaceLogin />} />
          <Route path="/workplace" element={<WorkplaceTransparency />} />
          <Route path="/safety/login" element={<SafetyLogin />} />
          <Route path="/safety" element={<SafetySupport />} />
          <Route path="/government/login" element={<GovernmentLogin />} />
          <Route path="/government" element={<GovernmentTransparency />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
