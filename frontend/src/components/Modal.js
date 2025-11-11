import React, { useState, useEffect } from 'react';
import './Modal.css';

const Modal = ({ title, onClose, onSubmit, initialData, fields }) => {
  const [formData, setFormData] = useState({});

  useEffect(() => {
    if (initialData) {
      const data = { ...initialData };
      // Handle nested fields like vehicleInfo.vehicleNumber
      fields.forEach(field => {
        if (field.name.includes('.')) {
          const parts = field.name.split('.');
          if (data[parts[0]] && data[parts[0]][parts[1]] !== undefined) {
            data[field.name] = data[parts[0]][parts[1]];
          }
        }
      });
      setFormData(data);
    } else {
      const initial = {};
      fields.forEach(field => {
        if (field.type === 'checkbox') {
          initial[field.name] = false;
        } else {
          initial[field.name] = '';
        }
      });
      setFormData(initial);
    }
  }, [initialData, fields]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Convert nested field names back to nested objects
    const submitData = { ...formData };
    fields.forEach(field => {
      if (field.name.includes('.')) {
        const parts = field.name.split('.');
        if (!submitData[parts[0]]) {
          submitData[parts[0]] = {};
        }
        submitData[parts[0]][parts[1]] = submitData[field.name];
        delete submitData[field.name];
      }
    });

    // Convert date strings to Date objects if needed
    fields.forEach(field => {
      if (field.type === 'date' && submitData[field.name]) {
        submitData[field.name] = new Date(submitData[field.name]);
      }
    });

    onSubmit(submitData);
  };

  const renderField = (field) => {
    const value = formData[field.name] || '';
    
    if (field.type === 'select') {
      return (
        <select
          name={field.name}
          value={value}
          onChange={handleChange}
          required={field.required}
        >
          <option value="">Select {field.label}</option>
          {field.options?.map(option => {
            if (typeof option === 'object') {
              return (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              );
            }
            return (
              <option key={option} value={option}>
                {option}
              </option>
            );
          })}
        </select>
      );
    }

    if (field.type === 'textarea') {
      return (
        <textarea
          name={field.name}
          value={value}
          onChange={handleChange}
          required={field.required}
        />
      );
    }

    if (field.type === 'checkbox') {
      return (
        <input
          type="checkbox"
          name={field.name}
          checked={formData[field.name] || false}
          onChange={handleChange}
        />
      );
    }

    if (field.type === 'date') {
      const dateValue = value instanceof Date 
        ? value.toISOString().split('T')[0]
        : (value || '');
      return (
        <input
          type="date"
          name={field.name}
          value={dateValue}
          onChange={handleChange}
          required={field.required}
        />
      );
    }

    return (
      <input
        type={field.type || 'text'}
        name={field.name}
        value={value}
        onChange={handleChange}
        required={field.required}
      />
    );
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">{title}</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>
        <form onSubmit={handleSubmit}>
          {fields.map(field => (
            <div key={field.name} className="form-group">
              <label>
                {field.label}
                {field.required && <span style={{ color: 'red' }}> *</span>}
              </label>
              {renderField(field)}
            </div>
          ))}
          <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', marginTop: '20px' }}>
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              {initialData ? 'Update' : 'Create'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Modal;

