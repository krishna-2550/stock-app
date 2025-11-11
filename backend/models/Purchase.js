const mongoose = require('mongoose');

const purchaseSchema = new mongoose.Schema({
  purchaseDate: {
    type: Date,
    required: true,
    default: Date.now
  },
  customer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  gpsDevice: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'GPS',
    required: true
  },
  simCard: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'SIM',
    required: true
  },
  amount: {
    type: Number,
    required: true
  },
  paymentStatus: {
    type: String,
    enum: ['pending', 'paid', 'partial'],
    default: 'pending'
  },
  paymentMethod: {
    type: String,
    default: ''
  },
  invoiceNumber: {
    type: String,
    unique: true,
    sparse: true
  },
  notes: {
    type: String,
    default: ''
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Purchase', purchaseSchema);

