const express = require('express');
const router = express.Router();
const Software = require('../models/Software');

// Get all software versions
router.get('/', async (req, res) => {
  try {
    const software = await Software.find().sort({ releaseDate: -1 });
    res.json(software);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get single software version
router.get('/:id', async (req, res) => {
  try {
    const software = await Software.findById(req.params.id)
      .populate('installationLogs.deviceId', 'deviceId model');
    if (!software) {
      return res.status(404).json({ error: 'Software not found' });
    }
    res.json(software);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Add new software version
router.post('/', async (req, res) => {
  try {
    const software = new Software(req.body);
    await software.save();
    res.status(201).json(software);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Update software version
router.put('/:id', async (req, res) => {
  try {
    const software = await Software.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!software) {
      return res.status(404).json({ error: 'Software not found' });
    }
    res.json(software);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Add installation log
router.post('/:id/install', async (req, res) => {
  try {
    const software = await Software.findById(req.params.id);
    if (!software) {
      return res.status(404).json({ error: 'Software not found' });
    }
    software.installationLogs.push(req.body);
    await software.save();
    res.json(software);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Delete software version
router.delete('/:id', async (req, res) => {
  try {
    const software = await Software.findByIdAndDelete(req.params.id);
    if (!software) {
      return res.status(404).json({ error: 'Software not found' });
    }
    res.json({ message: 'Software deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

