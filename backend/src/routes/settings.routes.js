const express = require('express');
const router = express.Router();
const settingsController = require('../controllers/settings.controller');
const { protect, authorize } = require('../middleware/auth.middleware');

// Get all settings
router.get('/', settingsController.getSettings);

// Update general settings
router.post('/general', protect, authorize('admin'), settingsController.updateGeneralSettings);

// Update appearance settings
router.post('/appearance', protect, authorize('admin'), settingsController.updateAppearanceSettings);

// Update SEO settings
router.post('/seo', protect, authorize('admin'), settingsController.updateSeoSettings);

// Update notification settings
router.post('/notifications', protect, authorize('admin'), settingsController.updateNotificationSettings);

// Update backup settings
router.post('/backup', protect, authorize('admin'), settingsController.updateBackupSettings);

module.exports = router;
