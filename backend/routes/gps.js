const express = require('express');
const router = express.Router();
const GPS = require('../models/GPS');

// Get all GPS devices
router.get('/', async (req, res) => {
  try {
    const { status } = req.query;
    const filter = status ? { status } : {};
    const devices = await GPS.find(filter)
      .populate('assignedTo', 'name phone email')
      .populate('softwareVersion', 'version name')
      .populate('simCard', 'simNumber operator status')
      .sort({ createdAt: -1 });
    res.json(devices);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get single GPS device
router.get('/:id', async (req, res) => {
  try {
    const device = await GPS.findById(req.params.id)
      .populate('assignedTo', 'name phone email')
      .populate('softwareVersion', 'version name')
      .populate('simCard', 'simNumber operator status');
    if (!device) {
      return res.status(404).json({ error: 'Device not found' });
    }
    res.json(device);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Add new GPS device
router.post('/', async (req, res) => {
  try {
    const device = new GPS(req.body);
    await device.save();
    res.status(201).json(device);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Update GPS device
router.put('/:id', async (req, res) => {
  try {
    const device = await GPS.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!device) {
      return res.status(404).json({ error: 'Device not found' });
    }
    res.json(device);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Delete GPS device
router.delete('/:id', async (req, res) => {
  try {
    const device = await GPS.findByIdAndDelete(req.params.id);
    if (!device) {
      return res.status(404).json({ error: 'Device not found' });
    }
    res.json({ message: 'Device deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get stock summary
router.get('/stock/summary', async (req, res) => {
  try {
    const summary = await GPS.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      }
    ]);
    res.json(summary);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

