const express = require('express');
const router = express.Router();
const SIM = require('../models/SIM');
const User = require('../models/User');

// Get upcoming renewals
router.get('/upcoming', async (req, res) => {
  try {
    const days = parseInt(req.query.days) || 30;
    const futureDate = new Date();
    futureDate.setDate(futureDate.getDate() + days);
    
    // Get SIMs expiring soon
    const expiringSIMs = await SIM.find({
      expiryDate: { $lte: futureDate, $gte: new Date() },
      status: 'active'
    }).populate('assignedTo', 'deviceId model');
    
    // Get users with renewal records due soon
    const users = await User.find({
      'renewalRecords.nextRenewalDate': { $lte: futureDate, $gte: new Date() },
      'renewalRecords.status': 'pending'
    });
    
    res.json({
      sims: expiringSIMs,
      users: users,
      count: expiringSIMs.length + users.length
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get expired SIMs
router.get('/expired', async (req, res) => {
  try {
    const expiredSIMs = await SIM.find({
      expiryDate: { $lt: new Date() },
      status: { $in: ['active', 'expired'] }
    }).populate('assignedTo', 'deviceId model');
    
    res.json({
      sims: expiredSIMs,
      count: expiredSIMs.length
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Add renewal record to user
router.post('/user/:userId', async (req, res) => {
  try {
    const user = await User.findById(req.params.userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    user.renewalRecords.push(req.body);
    await user.save();
    res.json(user);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;

