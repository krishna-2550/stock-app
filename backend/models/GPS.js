const mongoose = require('mongoose');

const gpsSchema = new mongoose.Schema({
  deviceId: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  model: {
    type: String,
    required: true
  },
  manufacturer: {
    type: String,
    required: true
  },
  status: {
    type: String,
    enum: ['available', 'sold', 'defective'],
    default: 'available'
  },
  purchaseDate: {
    type: Date,
    default: Date.now
  },
  assignedTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null
  },
  softwareVersion: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Software',
    default: null
  },
  simCard: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'SIM',
    default: null
  },
  notes: {
    type: String,
    default: ''
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('GPS', gpsSchema);

