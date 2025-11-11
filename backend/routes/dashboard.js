const express = require('express');
const router = express.Router();
const GPS = require('../models/GPS');
const SIM = require('../models/SIM');
const User = require('../models/User');
const Purchase = require('../models/Purchase');
const ServiceCall = require('../models/ServiceCall');

// Get dashboard statistics
router.get('/stats', async (req, res) => {
  try {
    // Check if MongoDB is connected
    const mongoose = require('mongoose');
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({ 
        error: 'Database not connected. Please ensure MongoDB is running.',
        details: 'MongoDB connection is required for the dashboard to work.'
      });
    }

    const [
      totalDevices,
      availableDevices,
      soldDevices,
      defectiveDevices,
      activeSIMs,
      expiredSIMs,
      totalUsers,
      totalPurchases,
      pendingServiceCalls,
      completedServiceCalls
    ] = await Promise.all([
      GPS.countDocuments().catch(() => 0),
      GPS.countDocuments({ status: 'available' }).catch(() => 0),
      GPS.countDocuments({ status: 'sold' }).catch(() => 0),
      GPS.countDocuments({ status: 'defective' }).catch(() => 0),
      SIM.countDocuments({ status: 'active' }).catch(() => 0),
      SIM.countDocuments({ status: 'expired' }).catch(() => 0),
      User.countDocuments().catch(() => 0),
      Purchase.countDocuments().catch(() => 0),
      ServiceCall.countDocuments({ status: { $in: ['pending', 'in-progress'] } }).catch(() => 0),
      ServiceCall.countDocuments({ status: 'completed' }).catch(() => 0)
    ]);

    // Get renewals due in next 30 days
    const futureDate = new Date();
    futureDate.setDate(futureDate.getDate() + 30);
    const renewalsDue = await SIM.countDocuments({
      expiryDate: { $lte: futureDate, $gte: new Date() },
      status: 'active'
    }).catch(() => 0);

    // Get recent purchases (last 30 days)
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    const recentPurchases = await Purchase.countDocuments({
      purchaseDate: { $gte: thirtyDaysAgo }
    }).catch(() => 0);

    res.json({
      devices: {
        total: totalDevices,
        available: availableDevices,
        sold: soldDevices,
        defective: defectiveDevices
      },
      sims: {
        active: activeSIMs,
        expired: expiredSIMs,
        renewalsDue
      },
      users: {
        total: totalUsers
      },
      purchases: {
        total: totalPurchases,
        recent: recentPurchases
      },
      serviceCalls: {
        pending: pendingServiceCalls,
        completed: completedServiceCalls
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

