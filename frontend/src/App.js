import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import GPSStock from './pages/GPSStock';
import SIMManagement from './pages/SIMManagement';
import Software from './pages/Software';
import Users from './pages/Users';
import Purchases from './pages/Purchases';
import ServiceCalls from './pages/ServiceCalls';
import Renewals from './pages/Renewals';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <div className="container">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/gps" element={<GPSStock />} />
            <Route path="/sim" element={<SIMManagement />} />
            <Route path="/software" element={<Software />} />
            <Route path="/users" element={<Users />} />
            <Route path="/purchases" element={<Purchases />} />
            <Route path="/service-calls" element={<ServiceCalls />} />
            <Route path="/renewals" element={<Renewals />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;

