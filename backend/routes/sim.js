const express = require('express');
const router = express.Router();
const SIM = require('../models/SIM');

// Get all SIM cards
router.get('/', async (req, res) => {
  try {
    const { status } = req.query;
    const filter = status ? { status } : {};
    const sims = await SIM.find(filter)
      .populate('assignedTo', 'deviceId model status')
      .sort({ expiryDate: 1 });
    res.json(sims);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get single SIM card
router.get('/:id', async (req, res) => {
  try {
    const sim = await SIM.findById(req.params.id)
      .populate('assignedTo', 'deviceId model status');
    if (!sim) {
      return res.status(404).json({ error: 'SIM card not found' });
    }
    res.json(sim);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Add new SIM card
router.post('/', async (req, res) => {
  try {
    const sim = new SIM(req.body);
    await sim.save();
    res.status(201).json(sim);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Update SIM card
router.put('/:id', async (req, res) => {
  try {
    const sim = await SIM.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!sim) {
      return res.status(404).json({ error: 'SIM card not found' });
    }
    res.json(sim);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Delete SIM card
router.delete('/:id', async (req, res) => {
  try {
    const sim = await SIM.findByIdAndDelete(req.params.id);
    if (!sim) {
      return res.status(404).json({ error: 'SIM card not found' });
    }
    res.json({ message: 'SIM card deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Check and update expired SIMs
router.get('/check/expired', async (req, res) => {
  try {
    const sims = await SIM.find({ status: 'active' });
    const expired = [];
    for (const sim of sims) {
      if (sim.checkExpiry()) {
        await sim.save();
        expired.push(sim);
      }
    }
    res.json({ expired, count: expired.length });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

