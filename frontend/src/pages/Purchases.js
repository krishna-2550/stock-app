import React, { useState, useEffect } from 'react';
import { purchasesAPI, usersAPI, gpsAPI, simAPI } from '../services/api';
import Modal from '../components/Modal';

const Purchases = () => {
  const [purchases, setPurchases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingPurchase, setEditingPurchase] = useState(null);
  const [users, setUsers] = useState([]);
  const [devices, setDevices] = useState([]);
  const [sims, setSims] = useState([]);

  useEffect(() => {
    fetchPurchases();
    fetchUsers();
    fetchDevices();
    fetchSIMs();
  }, []);

  const fetchPurchases = async () => {
    try {
      const response = await purchasesAPI.getAll();
      setPurchases(response.data);
    } catch (error) {
      console.error('Error fetching purchases:', error);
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
      const response = await gpsAPI.getAll('available');
      setDevices(response.data);
    } catch (error) {
      console.error('Error fetching devices:', error);
    }
  };

  const fetchSIMs = async () => {
    try {
      const response = await simAPI.getAll('active');
      setSims(response.data);
    } catch (error) {
      console.error('Error fetching SIMs:', error);
    }
  };

  const handleSubmit = async (formData) => {
    try {
      if (editingPurchase) {
        await purchasesAPI.update(editingPurchase._id, formData);
      } else {
        await purchasesAPI.create(formData);
      }
      fetchPurchases();
      fetchDevices();
      setShowModal(false);
      setEditingPurchase(null);
    } catch (error) {
      alert('Error saving purchase: ' + (error.response?.data?.error || error.message));
    }
  };

  const handleEdit = (purchase) => {
    setEditingPurchase(purchase);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this purchase record?')) {
      try {
        await purchasesAPI.delete(id);
        fetchPurchases();
      } catch (error) {
        alert('Error deleting purchase: ' + (error.response?.data?.error || error.message));
      }
    }
  };

  const getPaymentBadge = (status) => {
    const badges = {
      paid: 'badge-success',
      pending: 'badge-warning',
      partial: 'badge-info'
    };
    return <span className={`badge ${badges[status] || 'badge-secondary'}`}>{status}</span>;
  };

  if (loading) {
    return <div className="loading">Loading purchases...</div>;
  }

  const userOptions = users.map(u => ({ value: u._id, label: `${u.name} (${u.phone})` }));
  const deviceOptions = devices.map(d => ({ value: d._id, label: `${d.deviceId} - ${d.model}` }));
  const simOptions = sims.map(s => ({ value: s._id, label: `${s.simNumber} (${s.operator})` }));

  return (
    <div>
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Purchase History</h2>
          <button className="btn btn-primary" onClick={() => { setEditingPurchase(null); setShowModal(true); }}>
            + Record New Purchase
          </button>
        </div>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Customer</th>
                <th>Device ID</th>
                <th>SIM Number</th>
                <th>Amount</th>
                <th>Payment Status</th>
                <th>Invoice</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {purchases.length === 0 ? (
                <tr>
                  <td colSpan="8" className="empty-state">No purchases found</td>
                </tr>
              ) : (
                purchases.map((purchase) => (
                  <tr key={purchase._id}>
                    <td>{new Date(purchase.purchaseDate).toLocaleDateString()}</td>
                    <td>{purchase.customer?.name || 'N/A'}</td>
                    <td>{purchase.gpsDevice?.deviceId || 'N/A'}</td>
                    <td>{purchase.simCard?.simNumber || 'N/A'}</td>
                    <td>₹{purchase.amount}</td>
                    <td>{getPaymentBadge(purchase.paymentStatus)}</td>
                    <td>{purchase.invoiceNumber || 'N/A'}</td>
                    <td>
                      <button className="btn btn-secondary" onClick={() => handleEdit(purchase)} style={{ marginRight: '5px' }}>
                        Edit
                      </button>
                      <button className="btn btn-danger" onClick={() => handleDelete(purchase._id)}>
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
          title={editingPurchase ? 'Edit Purchase' : 'Record New Purchase'}
          onClose={() => { setShowModal(false); setEditingPurchase(null); }}
          onSubmit={handleSubmit}
          initialData={editingPurchase}
          fields={[
            { name: 'purchaseDate', label: 'Purchase Date', type: 'date', required: true },
            { name: 'customer', label: 'Customer', type: 'select', options: userOptions, required: true },
            { name: 'gpsDevice', label: 'GPS Device', type: 'select', options: deviceOptions, required: true },
            { name: 'simCard', label: 'SIM Card', type: 'select', options: simOptions, required: true },
            { name: 'amount', label: 'Amount', type: 'number', required: true },
            { name: 'paymentStatus', label: 'Payment Status', type: 'select', options: ['pending', 'paid', 'partial'], required: true },
            { name: 'paymentMethod', label: 'Payment Method', type: 'text' },
            { name: 'invoiceNumber', label: 'Invoice Number', type: 'text' },
            { name: 'notes', label: 'Notes', type: 'textarea' }
          ]}
        />
      )}
    </div>
  );
};

export default Purchases;

