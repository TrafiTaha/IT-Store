const express = require('express');
const {
  getFooter,
  createFooter,
  updateFooter
} = require('../controllers/footer.controller');

const router = express.Router();

const { protect, authorize } = require('../middleware/auth.middleware');

router.get('/', getFooter);
router.post('/', protect, authorize('admin'), createFooter);
router.put('/', protect, authorize('admin'), updateFooter);

module.exports = router;
