import React, { useState, useEffect } from 'react';
import { renewalsAPI } from '../services/api';

const Renewals = () => {
  const [upcomingRenewals, setUpcomingRenewals] = useState({ sims: [], users: [], count: 0 });
  const [expiredRenewals, setExpiredRenewals] = useState({ sims: [], count: 0 });
  const [loading, setLoading] = useState(true);
  const [daysFilter, setDaysFilter] = useState(30);

  useEffect(() => {
    fetchRenewals();
  }, [daysFilter]);

  const fetchRenewals = async () => {
    try {
      const [upcoming, expired] = await Promise.all([
        renewalsAPI.getUpcoming(daysFilter),
        renewalsAPI.getExpired()
      ]);
      setUpcomingRenewals(upcoming.data);
      setExpiredRenewals(expired.data);
    } catch (error) {
      console.error('Error fetching renewals:', error);
    } finally {
      setLoading(false);
    }
  };

  const getDaysUntilExpiry = (expiryDate) => {
    const days = Math.ceil((new Date(expiryDate) - new Date()) / (1000 * 60 * 60 * 24));
    return days;
  };

  if (loading) {
    return <div className="loading">Loading renewals...</div>;
  }

  return (
    <div>
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Upcoming Renewals</h2>
          <div className="search-filter">
            <label>Show renewals due in next:</label>
            <select value={daysFilter} onChange={(e) => setDaysFilter(Number(e.target.value))}>
              <option value={7}>7 days</option>
              <option value={15}>15 days</option>
              <option value={30}>30 days</option>
              <option value={60}>60 days</option>
              <option value={90}>90 days</option>
            </select>
          </div>
        </div>

        <div style={{ marginBottom: '20px' }}>
          <h3>SIM Cards Expiring Soon ({upcomingRenewals.sims.length})</h3>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>SIM Number</th>
                  <th>Operator</th>
                  <th>Expiry Date</th>
                  <th>Days Remaining</th>
                  <th>Assigned Device</th>
                </tr>
              </thead>
              <tbody>
                {upcomingRenewals.sims.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="empty-state">No SIMs expiring in the next {daysFilter} days</td>
                  </tr>
                ) : (
                  upcomingRenewals.sims.map((sim) => {
                    const daysRemaining = getDaysUntilExpiry(sim.expiryDate);
                    return (
                      <tr key={sim._id} style={daysRemaining <= 7 ? { backgroundColor: '#fff3cd' } : {}}>
                        <td>{sim.simNumber}</td>
                        <td>{sim.operator}</td>
                        <td>{new Date(sim.expiryDate).toLocaleDateString()}</td>
                        <td>
                          <span className={`badge ${daysRemaining <= 7 ? 'badge-danger' : 'badge-warning'}`}>
                            {daysRemaining} days
                          </span>
                        </td>
                        <td>{sim.assignedTo?.deviceId || 'Unassigned'}</td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div style={{ marginBottom: '20px' }}>
          <h3>User Renewals Due Soon ({upcomingRenewals.users.length})</h3>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Customer Name</th>
                  <th>Phone</th>
                  <th>Renewal Type</th>
                  <th>Next Renewal Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {upcomingRenewals.users.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="empty-state">No user renewals due soon</td>
                  </tr>
                ) : (
                  upcomingRenewals.users.map((user) => (
                    user.renewalRecords
                      .filter(record => {
                        const daysUntilRenewal = getDaysUntilExpiry(record.nextRenewalDate);
                        return daysUntilRenewal <= daysFilter && daysUntilRenewal >= 0 && record.status === 'pending';
                      })
                      .map((record, idx) => (
                        <tr key={`${user._id}-${idx}`}>
                          <td>{user.name}</td>
                          <td>{user.phone}</td>
                          <td>{record.type}</td>
                          <td>{new Date(record.nextRenewalDate).toLocaleDateString()}</td>
                          <td>
                            <span className="badge badge-warning">{record.status}</span>
                          </td>
                        </tr>
                      ))
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Expired SIM Cards ({expiredRenewals.count})</h2>
        </div>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>SIM Number</th>
                <th>Operator</th>
                <th>Expiry Date</th>
                <th>Assigned Device</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {expiredRenewals.sims.length === 0 ? (
                <tr>
                  <td colSpan="5" className="empty-state">No expired SIM cards</td>
                </tr>
              ) : (
                expiredRenewals.sims.map((sim) => (
                  <tr key={sim._id} style={{ backgroundColor: '#f8d7da' }}>
                    <td>{sim.simNumber}</td>
                    <td>{sim.operator}</td>
                    <td>{new Date(sim.expiryDate).toLocaleDateString()}</td>
                    <td>{sim.assignedTo?.deviceId || 'Unassigned'}</td>
                    <td>
                      <span className="badge badge-danger">Expired</span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Renewals;

