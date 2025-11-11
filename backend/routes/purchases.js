const express = require('express');
const router = express.Router();
const Purchase = require('../models/Purchase');
const GPS = require('../models/GPS');
const User = require('../models/User');

// Get all purchases
router.get('/', async (req, res) => {
  try {
    const purchases = await Purchase.find()
      .populate('customer', 'name phone email')
      .populate('gpsDevice', 'deviceId model manufacturer')
      .populate('simCard', 'simNumber operator')
      .sort({ purchaseDate: -1 });
    res.json(purchases);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get single purchase
router.get('/:id', async (req, res) => {
  try {
    const purchase = await Purchase.findById(req.params.id)
      .populate('customer', 'name phone email vehicleInfo')
      .populate('gpsDevice', 'deviceId model manufacturer')
      .populate('simCard', 'simNumber operator activationDate expiryDate');
    if (!purchase) {
      return res.status(404).json({ error: 'Purchase not found' });
    }
    res.json(purchase);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create new purchase
router.post('/', async (req, res) => {
  try {
    const purchase = new Purchase(req.body);
    
    // Update GPS device status to 'sold' and assign to customer
    const gpsDevice = await GPS.findById(req.body.gpsDevice);
    if (gpsDevice) {
      gpsDevice.status = 'sold';
      gpsDevice.assignedTo = req.body.customer;
      await gpsDevice.save();
    }
    
    // Add GPS device to user's devices
    const user = await User.findById(req.body.customer);
    if (user && !user.gpsDevices.includes(req.body.gpsDevice)) {
      user.gpsDevices.push(req.body.gpsDevice);
      await user.save();
    }
    
    // Generate invoice number if not provided
    if (!purchase.invoiceNumber) {
      const count = await Purchase.countDocuments();
      purchase.invoiceNumber = `INV-${Date.now()}-${count + 1}`;
    }
    
    await purchase.save();
    res.status(201).json(purchase);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Update purchase
router.put('/:id', async (req, res) => {
  try {
    const purchase = await Purchase.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!purchase) {
      return res.status(404).json({ error: 'Purchase not found' });
    }
    res.json(purchase);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Delete purchase
router.delete('/:id', async (req, res) => {
  try {
    const purchase = await Purchase.findByIdAndDelete(req.params.id);
    if (!purchase) {
      return res.status(404).json({ error: 'Purchase not found' });
    }
    res.json({ message: 'Purchase deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

