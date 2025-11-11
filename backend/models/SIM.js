const mongoose = require('mongoose');

const simSchema = new mongoose.Schema({
  simNumber: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  operator: {
    type: String,
    required: true
  },
  activationDate: {
    type: Date,
    required: true
  },
  expiryDate: {
    type: Date,
    required: true
  },
  status: {
    type: String,
    enum: ['active', 'expired', 'inactive'],
    default: 'active'
  },
  assignedTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'GPS',
    default: null
  },
  autoRenewal: {
    type: Boolean,
    default: false
  },
  notes: {
    type: String,
    default: ''
  }
}, {
  timestamps: true
});

// Check if SIM is expired
simSchema.methods.checkExpiry = function() {
  if (this.expiryDate < new Date() && this.status === 'active') {
    this.status = 'expired';
    return true;
  }
  return false;
};

module.exports = mongoose.model('SIM', simSchema);

