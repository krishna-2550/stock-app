import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { dashboardAPI } from '../services/api';
import './Dashboard.css';

const Dashboard = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchStats = useCallback(async () => {
    try {
      setError(null);
      const response = await dashboardAPI.getStats();
      setStats(response.data);
    } catch (error) {
      console.error('Error fetching stats:', error);
      const errorMessage = error.response?.data?.error || error.response?.data?.details || error.message || 'Failed to load dashboard data';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  if (loading) {
    return <div className="loading">Loading dashboard...</div>;
  }

  if (error) {
    const isDbError = error.includes('Database') || error.includes('MongoDB');
    return (
      <div className="card">
        <div style={{ textAlign: 'center', padding: '40px' }}>
          <h2 style={{ color: '#dc3545', marginBottom: '10px' }}>Error Loading Dashboard</h2>
          <p style={{ color: '#666', marginBottom: '20px' }}>{error}</p>
          {isDbError && (
            <div style={{ backgroundColor: '#fff3cd', padding: '15px', borderRadius: '6px', marginBottom: '20px', textAlign: 'left' }}>
              <strong>MongoDB Setup Required:</strong>
              <ol style={{ marginTop: '10px', paddingLeft: '20px' }}>
                <li>Install MongoDB: <code>brew install mongodb-community</code> (macOS)</li>
                <li>Start MongoDB: <code>mongod</code> or <code>brew services start mongodb-community</code></li>
                <li>Or use MongoDB Atlas (cloud) and update connection string in <code>backend/.env</code></li>
              </ol>
            </div>
          )}
          <button className="btn btn-primary" onClick={fetchStats}>
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (!stats) {
    return <div className="loading">No data available</div>;
  }

  return (
    <div className="dashboard">
      <h1>Dashboard Overview</h1>
      
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-label">Total Devices</div>
          <div className="stat-value">{stats.devices.total}</div>
          <div className="stat-details">
            <span>Available: {stats.devices.available}</span> | 
            <span> Sold: {stats.devices.sold}</span> | 
            <span> Defective: {stats.devices.defective}</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-label">SIM Cards</div>
          <div className="stat-value">{stats.sims.active}</div>
          <div className="stat-details">
            <span>Active: {stats.sims.active}</span> | 
            <span> Expired: {stats.sims.expired}</span> | 
            <span> Renewals Due: {stats.sims.renewalsDue}</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-label">Total Users</div>
          <div className="stat-value">{stats.users.total}</div>
        </div>

        <div className="stat-card">
          <div className="stat-label">Total Purchases</div>
          <div className="stat-value">{stats.purchases.total}</div>
          <div className="stat-details">
            Recent (30 days): {stats.purchases.recent}
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-label">Service Calls</div>
          <div className="stat-value">{stats.serviceCalls.pending}</div>
          <div className="stat-details">
            <span>Pending: {stats.serviceCalls.pending}</span> | 
            <span> Completed: {stats.serviceCalls.completed}</span>
          </div>
        </div>
      </div>

      <div className="dashboard-sections">
        <div className="dashboard-section">
          <h2>Quick Actions</h2>
          <div className="quick-actions">
            <button 
              className="btn btn-primary" 
              onClick={() => navigate('/gps')}
            >
              Add New GPS Device
            </button>
            <button 
              className="btn btn-primary" 
              onClick={() => navigate('/sim')}
            >
              Add New SIM Card
            </button>
            <button 
              className="btn btn-primary" 
              onClick={() => navigate('/service-calls')}
            >
              Create Service Call
            </button>
            <button 
              className="btn btn-primary" 
              onClick={() => navigate('/purchases')}
            >
              Record Purchase
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

