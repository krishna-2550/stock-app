import React, { useState, useEffect } from 'react';
import { serviceCallsAPI, usersAPI, gpsAPI } from '../services/api';
import Modal from '../components/Modal';

const ServiceCalls = () => {
  const [serviceCalls, setServiceCalls] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingCall, setEditingCall] = useState(null);
  const [filterStatus, setFilterStatus] = useState('');
  const [users, setUsers] = useState([]);
  const [devices, setDevices] = useState([]);

  useEffect(() => {
    fetchServiceCalls();
    fetchUsers();
    fetchDevices();
  }, [filterStatus]);

  const fetchServiceCalls = async () => {
    try {
      const response = await serviceCallsAPI.getAll(filterStatus || undefined);
      setServiceCalls(response.data);
    } catch (error) {
      console.error('Error fetching service calls:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchUsers = async () => {
    try {
      const response = await usersAPI.getAll();
      setUsers(response.data);
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  };

  const fetchDevices = async () => {
    try {
      const response = await gpsAPI.getAll();
      setDevices(response.data);
    } catch (error) {
      console.error('Error fetching devices:', error);
    }
  };

  const handleSubmit = async (formData) => {
    try {
      if (editingCall) {
        await serviceCallsAPI.update(editingCall._id, formData);
      } else {
        await serviceCallsAPI.create(formData);
      }
      fetchServiceCalls();
      setShowModal(false);
      setEditingCall(null);
    } catch (error) {
      alert('Error saving service call: ' + (error.response?.data?.error || error.message));
    }
  };

  const handleEdit = (call) => {
    setEditingCall(call);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this service call?')) {
      try {
        await serviceCallsAPI.delete(id);
        fetchServiceCalls();
      } catch (error) {
        alert('Error deleting service call: ' + (error.response?.data?.error || error.message));
      }
    }
  };

  const getStatusBadge = (status) => {
    const badges = {
      pending: 'badge-warning',
      'in-progress': 'badge-info',
      completed: 'badge-success',
      cancelled: 'badge-secondary'
    };
    return <span className={`badge ${badges[status] || 'badge-secondary'}`}>{status}</span>;
  };

  const getPriorityBadge = (priority) => {
    const badges = {
      urgent: 'badge-danger',
      high: 'badge-warning',
      medium: 'badge-info',
      low: 'badge-secondary'
    };
    return <span className={`badge ${badges[priority] || 'badge-secondary'}`}>{priority}</span>;
  };

  if (loading) {
    return <div className="loading">Loading service calls...</div>;
  }

  const userOptions = users.map(u => ({ value: u._id, label: `${u.name} (${u.phone})` }));
  const deviceOptions = devices.map(d => ({ value: d._id, label: `${d.deviceId} - ${d.model}` }));

  return (
    <div>
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Service Call Management</h2>
          <button className="btn btn-primary" onClick={() => { setEditingCall(null); setShowModal(true); }}>
            + Create Service Call
          </button>
        </div>

        <div className="search-filter">
          <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
            <option value="">All Status</option>
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Customer</th>
                <th>Issue</th>
                <th>Priority</th>
                <th>Status</th>
                <th>Assigned To</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {serviceCalls.length === 0 ? (
                <tr>
                  <td colSpan="7" className="empty-state">No service calls found</td>
                </tr>
              ) : (
                serviceCalls.map((call) => (
                  <tr key={call._id}>
                    <td>{new Date(call.createdAt).toLocaleDateString()}</td>
                    <td>{call.customer?.name || 'N/A'}</td>
                    <td>{call.issue}</td>
                    <td>{getPriorityBadge(call.priority)}</td>
                    <td>{getStatusBadge(call.status)}</td>
                    <td>{call.assignedTo || 'Unassigned'}</td>
                    <td>
                      <button className="btn btn-secondary" onClick={() => handleEdit(call)} style={{ marginRight: '5px' }}>
                        Edit
                      </button>
                      <button className="btn btn-danger" onClick={() => handleDelete(call._id)}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <Modal
          title={editingCall ? 'Edit Service Call' : 'Create Service Call'}
          onClose={() => { setShowModal(false); setEditingCall(null); }}
          onSubmit={handleSubmit}
          initialData={editingCall}
          fields={[
            { name: 'customer', label: 'Customer', type: 'select', options: userOptions, required: true },
            { name: 'gpsDevice', label: 'GPS Device', type: 'select', options: deviceOptions },
            { name: 'issue', label: 'Issue', type: 'text', required: true },
            { name: 'description', label: 'Description', type: 'textarea' },
            { name: 'priority', label: 'Priority', type: 'select', options: ['low', 'medium', 'high', 'urgent'], required: true },
            { name: 'status', label: 'Status', type: 'select', options: ['pending', 'in-progress', 'completed', 'cancelled'], required: true },
            { name: 'assignedTo', label: 'Assigned To (Technician)', type: 'text' },
            { name: 'resolution', label: 'Resolution', type: 'textarea' },
            { name: 'notes', label: 'Notes', type: 'textarea' }
          ]}
        />
      )}
    </div>
  );
};

export default ServiceCalls;

