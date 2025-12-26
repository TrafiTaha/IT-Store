const express = require('express');
const {
  getStats,
  getUserDistribution,
  getSalesData,
  getCategoryDistribution
} = require('../controllers/dashboard.controller');
const { protect, authorize } = require('../middleware/auth.middleware');

const router = express.Router();

// Protect all routes
router.use(protect);
// Temporarily removing admin check for testing
// router.use(authorize('admin'));

// Dashboard routes
router.get('/stats', getStats);
router.get('/user-distribution', getUserDistribution);
router.get('/sales', getSalesData);
router.get('/category-distribution', getCategoryDistribution);

module.exports = router;
