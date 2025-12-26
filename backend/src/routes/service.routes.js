const express = require('express');
const {
  getServices,
  getService,
  createService,
  updateService,
  deleteService,
  getServicesCount,
  searchServices
} = require('../controllers/service.controller');

const router = express.Router();

const { protect, authenticateToken, isAdmin } = require('../middleware/auth.middleware');

// Public routes
router.get('/', getServices);
router.get('/search', searchServices);
router.get('/count', getServicesCount);
router.get('/:id', getService);

// Protected routes - temporarily removing isAdmin middleware for testing
router.post('/', authenticateToken, createService);
router.put('/:id', authenticateToken, updateService);
router.delete('/:id', authenticateToken, deleteService);

module.exports = router;
