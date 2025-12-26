const express = require('express');
const router = express.Router();
const backupController = require('../controllers/backup.controller');
const { protect, authorize } = require('../middleware/auth.middleware');

// Get all backups
router.get('/', protect, authorize('admin'), backupController.getBackups);

// Create a new backup
router.post('/create', protect, authorize('admin'), backupController.createBackup);

// Download a backup
router.get('/download/:id', protect, authorize('admin'), backupController.downloadBackup);

// Restore from backup
router.post('/restore/:id', protect, authorize('admin'), backupController.restoreBackup);

// Delete a backup
router.delete('/:id', protect, authorize('admin'), backupController.deleteBackup);

module.exports = router;
