const express = require('express');
const {
  getMessages,
  getMessage,
  createMessage,
  updateMessage,
  deleteMessage,
  markAsRead,
  markAsReplied
} = require('../controllers/message.controller');

const router = express.Router();

const { protect, authenticateToken, isAdmin } = require('../middleware/auth.middleware');

// Public routes
router.post('/', createMessage);

// Protected routes - temporarily removing isAdmin middleware for testing
router.get('/', authenticateToken, getMessages);
router.get('/:id', authenticateToken, getMessage);
router.put('/:id', authenticateToken, updateMessage);
router.delete('/:id', authenticateToken, deleteMessage);
router.patch('/:id/read', authenticateToken, markAsRead);
router.patch('/:id/replied', authenticateToken, markAsReplied);

module.exports = router;
