import React, { useState, useEffect } from 'react';
import { softwareAPI } from '../services/api';
import Modal from '../components/Modal';

const Software = () => {
  const [software, setSoftware] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingSoftware, setEditingSoftware] = useState(null);

  useEffect(() => {
    fetchSoftware();
  }, []);

  const fetchSoftware = async () => {
    try {
      const response = await softwareAPI.getAll();
      setSoftware(response.data);
    } catch (error) {
      console.error('Error fetching software:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (formData) => {
    try {
      if (editingSoftware) {
        await softwareAPI.update(editingSoftware._id, formData);
      } else {
        await softwareAPI.create(formData);
      }
      fetchSoftware();
      setShowModal(false);
      setEditingSoftware(null);
    } catch (error) {
      alert('Error saving software: ' + (error.response?.data?.error || error.message));
    }
  };

  const handleEdit = (sw) => {
    setEditingSoftware(sw);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this software version?')) {
      try {
        await softwareAPI.delete(id);
        fetchSoftware();
      } catch (error) {
        alert('Error deleting software: ' + (error.response?.data?.error || error.message));
      }
    }
  };

  if (loading) {
    return <div className="loading">Loading software...</div>;
  }

  return (
    <div>
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Software Management</h2>
          <button className="btn btn-primary" onClick={() => { setEditingSoftware(null); setShowModal(true); }}>
            + Add New Software
          </button>
        </div>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Version</th>
                <th>Name</th>
                <th>Release Date</th>
                <th>Installations</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {software.length === 0 ? (
                <tr>
                  <td colSpan="6" className="empty-state">No software versions found</td>
                </tr>
              ) : (
                software.map((sw) => (
                  <tr key={sw._id}>
                    <td>{sw.version}</td>
                    <td>{sw.name}</td>
                    <td>{new Date(sw.releaseDate).toLocaleDateString()}</td>
                    <td>{sw.installationLogs?.length || 0}</td>
                    <td>
                      <span className={`badge ${sw.isActive ? 'badge-success' : 'badge-secondary'}`}>
                        {sw.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td>
                      <button className="btn btn-secondary" onClick={() => handleEdit(sw)} style={{ marginRight: '5px' }}>
                        Edit
                      </button>
                      <button className="btn btn-danger" onClick={() => handleDelete(sw._id)}>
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
          title={editingSoftware ? 'Edit Software' : 'Add New Software'}
          onClose={() => { setShowModal(false); setEditingSoftware(null); }}
          onSubmit={handleSubmit}
          initialData={editingSoftware}
          fields={[
            { name: 'version', label: 'Version', type: 'text', required: true },
            { name: 'name', label: 'Name', type: 'text', required: true },
            { name: 'releaseDate', label: 'Release Date', type: 'date', required: true },
            { name: 'description', label: 'Description', type: 'textarea' },
            { name: 'isActive', label: 'Active', type: 'checkbox' }
          ]}
        />
      )}
    </div>
  );
};

export default Software;

