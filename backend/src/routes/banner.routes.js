const express = require('express');
const {
  getBanner,
  createBanner,
  updateBanner
} = require('../controllers/banner.controller');

const router = express.Router();

const { protect, authorize } = require('../middleware/auth.middleware');

router.get('/', getBanner);
router.post('/', protect, authorize('admin'), createBanner);
router.put('/', protect, authorize('admin'), updateBanner);

module.exports = router;
