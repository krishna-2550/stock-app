const mongoose = require('mongoose');

const softwareSchema = new mongoose.Schema({
  version: {
    type: String,
    required: true,
    unique: true
  },
  name: {
    type: String,
    required: true
  },
  releaseDate: {
    type: Date,
    default: Date.now
  },
  description: {
    type: String,
    default: ''
  },
  installationLogs: [{
    deviceId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'GPS'
    },
    installedDate: {
      type: Date,
      default: Date.now
    },
    technician: {
      type: String,
      default: ''
    },
    notes: {
      type: String,
      default: ''
    }
  }],
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Software', softwareSchema);

