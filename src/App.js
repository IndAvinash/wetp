import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import WorkplaceTransparency from './pages/WorkplaceTransparency';
import SafetySupport from './pages/SafetySupport';
import GovernmentTransparency from './pages/GovernmentTransparency';
import './App.css';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/workplace" element={<WorkplaceTransparency />} />
          <Route path="/safety" element={<SafetySupport />} />
          <Route path="/government" element={<GovernmentTransparency />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
