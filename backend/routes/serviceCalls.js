const express = require('express');
const router = express.Router();
const ServiceCall = require('../models/ServiceCall');

// Get all service calls
router.get('/', async (req, res) => {
  try {
    const { status } = req.query;
    const filter = status ? { status } : {};
    const serviceCalls = await ServiceCall.find(filter)
      .populate('customer', 'name phone email')
      .populate('gpsDevice', 'deviceId model')
      .sort({ createdAt: -1 });
    res.json(serviceCalls);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get single service call
router.get('/:id', async (req, res) => {
  try {
    const serviceCall = await ServiceCall.findById(req.params.id)
      .populate('customer', 'name phone email vehicleInfo')
      .populate('gpsDevice', 'deviceId model manufacturer');
    if (!serviceCall) {
      return res.status(404).json({ error: 'Service call not found' });
    }
    res.json(serviceCall);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create new service call
router.post('/', async (req, res) => {
  try {
    const serviceCall = new ServiceCall(req.body);
    await serviceCall.save();
    res.status(201).json(serviceCall);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Update service call
router.put('/:id', async (req, res) => {
  try {
    if (req.body.status === 'completed' && !req.body.completedDate) {
      req.body.completedDate = new Date();
    }
    const serviceCall = await ServiceCall.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!serviceCall) {
      return res.status(404).json({ error: 'Service call not found' });
    }
    res.json(serviceCall);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Delete service call
router.delete('/:id', async (req, res) => {
  try {
    const serviceCall = await ServiceCall.findByIdAndDelete(req.params.id);
    if (!serviceCall) {
      return res.status(404).json({ error: 'Service call not found' });
    }
    res.json({ message: 'Service call deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

