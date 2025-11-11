import React, { useState, useEffect } from 'react';
import { gpsAPI } from '../services/api';
import Modal from '../components/Modal';

const GPSStock = () => {
  const [devices, setDevices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingDevice, setEditingDevice] = useState(null);
  const [filterStatus, setFilterStatus] = useState('');

  useEffect(() => {
    fetchDevices();
  }, [filterStatus]);

  const fetchDevices = async () => {
    try {
      const response = await gpsAPI.getAll(filterStatus || undefined);
      setDevices(response.data);
    } catch (error) {
      console.error('Error fetching devices:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (formData) => {
    try {
      if (editingDevice) {
        await gpsAPI.update(editingDevice._id, formData);
      } else {
        await gpsAPI.create(formData);
      }
      fetchDevices();
      setShowModal(false);
      setEditingDevice(null);
    } catch (error) {
      alert('Error saving device: ' + error.response?.data?.error || error.message);
    }
  };

  const handleEdit = (device) => {
    setEditingDevice(device);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this device?')) {
      try {
        await gpsAPI.delete(id);
        fetchDevices();
      } catch (error) {
        alert('Error deleting device: ' + error.response?.data?.error || error.message);
      }
    }
  };

  const getStatusBadge = (status) => {
    const badges = {
      available: 'badge-success',
      sold: 'badge-info',
      defective: 'badge-danger'
    };
    return <span className={`badge ${badges[status] || 'badge-secondary'}`}>{status}</span>;
  };

  if (loading) {
    return <div className="loading">Loading GPS devices...</div>;
  }

  return (
    <div>
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">GPS Stock Management</h2>
          <button className="btn btn-primary" onClick={() => { setEditingDevice(null); setShowModal(true); }}>
            + Add New Device
          </button>
        </div>

        <div className="search-filter">
          <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
            <option value="">All Status</option>
            <option value="available">Available</option>
            <option value="sold">Sold</option>
            <option value="defective">Defective</option>
          </select>
        </div>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Device ID</th>
                <th>Model</th>
                <th>Manufacturer</th>
                <th>Status</th>
                <th>Assigned To</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {devices.length === 0 ? (
                <tr>
                  <td colSpan="6" className="empty-state">No devices found</td>
                </tr>
              ) : (
                devices.map((device) => (
                  <tr key={device._id}>
                    <td>{device.deviceId}</td>
                    <td>{device.model}</td>
                    <td>{device.manufacturer}</td>
                    <td>{getStatusBadge(device.status)}</td>
                    <td>{device.assignedTo ? device.assignedTo.name : 'N/A'}</td>
                    <td>
                      <button className="btn btn-secondary" onClick={() => handleEdit(device)} style={{ marginRight: '5px' }}>
                        Edit
                      </button>
                      <button className="btn btn-danger" onClick={() => handleDelete(device._id)}>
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
          title={editingDevice ? 'Edit GPS Device' : 'Add New GPS Device'}
          onClose={() => { setShowModal(false); setEditingDevice(null); }}
          onSubmit={handleSubmit}
          initialData={editingDevice}
          fields={[
            { name: 'deviceId', label: 'Device ID', type: 'text', required: true },
            { name: 'model', label: 'Model', type: 'text', required: true },
            { name: 'manufacturer', label: 'Manufacturer', type: 'text', required: true },
            { name: 'status', label: 'Status', type: 'select', options: ['available', 'sold', 'defective'], required: true },
            { name: 'notes', label: 'Notes', type: 'textarea' }
          ]}
        />
      )}
    </div>
  );
};

export default GPSStock;

