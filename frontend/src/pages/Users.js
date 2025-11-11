import React, { useState, useEffect } from 'react';
import { usersAPI } from '../services/api';
import Modal from '../components/Modal';

const Users = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = searchQuery 
        ? await usersAPI.search(searchQuery)
        : await usersAPI.getAll();
      setUsers(response.data);
    } catch (error) {
      console.error('Error fetching users:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setLoading(true);
    fetchUsers();
  };

  const handleSubmit = async (formData) => {
    try {
      if (editingUser) {
        await usersAPI.update(editingUser._id, formData);
      } else {
        await usersAPI.create(formData);
      }
      fetchUsers();
      setShowModal(false);
      setEditingUser(null);
    } catch (error) {
      alert('Error saving user: ' + (error.response?.data?.error || error.message));
    }
  };

  const handleEdit = (user) => {
    setEditingUser(user);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await usersAPI.delete(id);
        fetchUsers();
      } catch (error) {
        alert('Error deleting user: ' + (error.response?.data?.error || error.message));
      }
    }
  };

  if (loading) {
    return <div className="loading">Loading users...</div>;
  }

  return (
    <div>
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">User Account Management</h2>
          <button className="btn btn-primary" onClick={() => { setEditingUser(null); setShowModal(true); }}>
            + Add New User
          </button>
        </div>

        <div className="search-filter">
          <form onSubmit={handleSearch} style={{ display: 'flex', gap: '10px', flex: 1 }}>
            <input
              type="text"
              placeholder="Search by name, phone, or email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{ flex: 1 }}
            />
            <button type="submit" className="btn btn-secondary">Search</button>
            {searchQuery && (
              <button type="button" className="btn btn-secondary" onClick={() => { setSearchQuery(''); fetchUsers(); }}>
                Clear
              </button>
            )}
          </form>
        </div>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Phone</th>
                <th>Email</th>
                <th>Vehicle Number</th>
                <th>GPS Devices</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.length === 0 ? (
                <tr>
                  <td colSpan="6" className="empty-state">No users found</td>
                </tr>
              ) : (
                users.map((user) => (
                  <tr key={user._id}>
                    <td>{user.name}</td>
                    <td>{user.phone}</td>
                    <td>{user.email}</td>
                    <td>{user.vehicleInfo?.vehicleNumber || 'N/A'}</td>
                    <td>{user.gpsDevices?.length || 0}</td>
                    <td>
                      <button className="btn btn-secondary" onClick={() => handleEdit(user)} style={{ marginRight: '5px' }}>
                        Edit
                      </button>
                      <button className="btn btn-danger" onClick={() => handleDelete(user._id)}>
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
          title={editingUser ? 'Edit User' : 'Add New User'}
          onClose={() => { setShowModal(false); setEditingUser(null); }}
          onSubmit={handleSubmit}
          initialData={editingUser}
          fields={[
            { name: 'name', label: 'Name', type: 'text', required: true },
            { name: 'phone', label: 'Phone', type: 'text', required: true },
            { name: 'email', label: 'Email', type: 'email', required: true },
            { name: 'vehicleInfo.vehicleNumber', label: 'Vehicle Number', type: 'text' },
            { name: 'vehicleInfo.vehicleType', label: 'Vehicle Type', type: 'text' },
            { name: 'vehicleInfo.vehicleModel', label: 'Vehicle Model', type: 'text' },
            { name: 'address', label: 'Address', type: 'textarea' }
          ]}
        />
      )}
    </div>
  );
};

export default Users;

