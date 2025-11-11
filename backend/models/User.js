const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  phone: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true
  },
  vehicleInfo: {
    vehicleNumber: {
      type: String,
      default: ''
    },
    vehicleType: {
      type: String,
      default: ''
    },
    vehicleModel: {
      type: String,
      default: ''
    }
  },
  gpsDevices: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'GPS'
  }],
  address: {
    type: String,
    default: ''
  },
  renewalRecords: [{
    type: {
      type: String,
      enum: ['sim', 'software'],
      required: true
    },
    renewalDate: {
      type: Date,
      required: true
    },
    nextRenewalDate: {
      type: Date,
      required: true
    },
    amount: {
      type: Number,
      default: 0
    },
    status: {
      type: String,
      enum: ['completed', 'pending'],
      default: 'completed'
    }
  }],
  supportRecords: [{
    date: {
      type: Date,
      default: Date.now
    },
    issue: {
      type: String,
      default: ''
    },
    resolution: {
      type: String,
      default: ''
    },
    technician: {
      type: String,
      default: ''
    }
  }]
}, {
  timestamps: true
});

module.exports = mongoose.model('User', userSchema);

