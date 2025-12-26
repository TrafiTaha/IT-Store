const express = require('express');
const {
  getAbout,
  createAbout,
  updateAbout
} = require('../controllers/about.controller');

const router = express.Router();

const { protect, authorize } = require('../middleware/auth.middleware');

router.get('/', getAbout);
router.post('/', protect, authorize('admin'), createAbout);
router.put('/', protect, authorize('admin'), updateAbout);

module.exports = router;
