import React, { useState, useEffect } from 'react';
import { simAPI } from '../services/api';
import Modal from '../components/Modal';

const SIMManagement = () => {
  const [sims, setSims] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingSIM, setEditingSIM] = useState(null);
  const [filterStatus, setFilterStatus] = useState('');

  useEffect(() => {
    fetchSIMs();
  }, [filterStatus]);

  const fetchSIMs = async () => {
    try {
      const response = await simAPI.getAll(filterStatus || undefined);
      setSims(response.data);
    } catch (error) {
      console.error('Error fetching SIMs:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (formData) => {
    try {
      if (editingSIM) {
        await simAPI.update(editingSIM._id, formData);
      } else {
        await simAPI.create(formData);
      }
      fetchSIMs();
      setShowModal(false);
      setEditingSIM(null);
    } catch (error) {
      alert('Error saving SIM: ' + (error.response?.data?.error || error.message));
    }
  };

  const handleEdit = (sim) => {
    setEditingSIM(sim);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this SIM card?')) {
      try {
        await simAPI.delete(id);
        fetchSIMs();
      } catch (error) {
        alert('Error deleting SIM: ' + (error.response?.data?.error || error.message));
      }
    }
  };

  const checkExpired = async () => {
    try {
      await simAPI.checkExpired();
      fetchSIMs();
      alert('Expired SIMs checked and updated');
    } catch (error) {
      alert('Error checking expired SIMs: ' + (error.response?.data?.error || error.message));
    }
  };

  const getStatusBadge = (status) => {
    const badges = {
      active: 'badge-success',
      expired: 'badge-danger',
      inactive: 'badge-secondary'
    };
    return <span className={`badge ${badges[status] || 'badge-secondary'}`}>{status}</span>;
  };

  const isExpiringSoon = (expiryDate) => {
    const daysUntilExpiry = Math.ceil((new Date(expiryDate) - new Date()) / (1000 * 60 * 60 * 24));
    return daysUntilExpiry <= 30 && daysUntilExpiry > 0;
  };

  if (loading) {
    return <div className="loading">Loading SIM cards...</div>;
  }

  return (
    <div>
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">SIM Card Management</h2>
          <div>
            <button className="btn btn-secondary" onClick={checkExpired} style={{ marginRight: '10px' }}>
              Check Expired
            </button>
            <button className="btn btn-primary" onClick={() => { setEditingSIM(null); setShowModal(true); }}>
              + Add New SIM
            </button>
          </div>
        </div>

        <div className="search-filter">
          <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
            <option value="">All Status</option>
            <option value="active">Active</option>
            <option value="expired">Expired</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>SIM Number</th>
                <th>Operator</th>
                <th>Activation Date</th>
                <th>Expiry Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {sims.length === 0 ? (
                <tr>
                  <td colSpan="6" className="empty-state">No SIM cards found</td>
                </tr>
              ) : (
                sims.map((sim) => {
                  const expiringSoon = isExpiringSoon(sim.expiryDate);
                  return (
                    <tr key={sim._id} style={expiringSoon ? { backgroundColor: '#fff3cd' } : {}}>
                      <td>{sim.simNumber}</td>
                      <td>{sim.operator}</td>
                      <td>{new Date(sim.activationDate).toLocaleDateString()}</td>
                      <td>
                        {new Date(sim.expiryDate).toLocaleDateString()}
                        {expiringSoon && <span className="badge badge-warning" style={{ marginLeft: '5px' }}>Expiring Soon</span>}
                      </td>
                      <td>{getStatusBadge(sim.status)}</td>
                      <td>
                        <button className="btn btn-secondary" onClick={() => handleEdit(sim)} style={{ marginRight: '5px' }}>
                          Edit
                        </button>
                        <button className="btn btn-danger" onClick={() => handleDelete(sim._id)}>
                          Delete
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <Modal
          title={editingSIM ? 'Edit SIM Card' : 'Add New SIM Card'}
          onClose={() => { setShowModal(false); setEditingSIM(null); }}
          onSubmit={handleSubmit}
          initialData={editingSIM}
          fields={[
            { name: 'simNumber', label: 'SIM Number', type: 'text', required: true },
            { name: 'operator', label: 'Operator', type: 'text', required: true },
            { name: 'activationDate', label: 'Activation Date', type: 'date', required: true },
            { name: 'expiryDate', label: 'Expiry Date', type: 'date', required: true },
            { name: 'status', label: 'Status', type: 'select', options: ['active', 'expired', 'inactive'], required: true },
            { name: 'autoRenewal', label: 'Auto Renewal', type: 'checkbox' },
            { name: 'notes', label: 'Notes', type: 'textarea' }
          ]}
        />
      )}
    </div>
  );
};

export default SIMManagement;

