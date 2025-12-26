const express = require('express');
const {
  getPortfolioItems,
  getPortfolioItemsByCategory,
  getPortfolioItem,
  createPortfolioItem,
  updatePortfolioItem,
  deletePortfolioItem
} = require('../controllers/portfolio.controller');

const router = express.Router();

const { protect, authorize } = require('../middleware/auth.middleware');

router.get('/', getPortfolioItems);
router.get('/category/:category', getPortfolioItemsByCategory);
router.get('/:id', getPortfolioItem);
router.post('/', protect, authorize('admin'), createPortfolioItem);
router.put('/:id', protect, authorize('admin'), updatePortfolioItem);
router.delete('/:id', protect, authorize('admin'), deletePortfolioItem);

module.exports = router;
