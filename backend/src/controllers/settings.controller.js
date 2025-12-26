const Settings = require('../models/settings.model');

// Get all settings
exports.getSettings = async (req, res) => {
  try {
    // Find settings or create default if none exists
    let settings = await Settings.findOne();
    
    if (!settings) {
      settings = await Settings.create({});
    }
    
    return res.status(200).json({
      success: true,
      data: settings
    });
  } catch (error) {
    console.error('Error getting settings:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error while getting settings',
      error: error.message
    });
  }
};

// Update general settings
exports.updateGeneralSettings = async (req, res) => {
  try {
    // Find settings or create default if none exists
    let settings = await Settings.findOne();
    
    if (!settings) {
      settings = await Settings.create({});
    }
    
    // Update general settings
    settings.general = req.body;
    await settings.save();
    
    return res.status(200).json({
      success: true,
      message: 'General settings updated successfully',
      data: settings.general
    });
  } catch (error) {
    console.error('Error updating general settings:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error while updating general settings',
      error: error.message
    });
  }
};

// Update appearance settings
exports.updateAppearanceSettings = async (req, res) => {
  try {
    // Find settings or create default if none exists
    let settings = await Settings.findOne();
    
    if (!settings) {
      settings = await Settings.create({});
    }
    
    // Update appearance settings
    settings.appearance = req.body;
    await settings.save();
    
    return res.status(200).json({
      success: true,
      message: 'Appearance settings updated successfully',
      data: settings.appearance
    });
  } catch (error) {
    console.error('Error updating appearance settings:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error while updating appearance settings',
      error: error.message
    });
  }
};

// Update SEO settings
exports.updateSeoSettings = async (req, res) => {
  try {
    // Find settings or create default if none exists
    let settings = await Settings.findOne();
    
    if (!settings) {
      settings = await Settings.create({});
    }
    
    // Update SEO settings
    settings.seo = req.body;
    await settings.save();
    
    return res.status(200).json({
      success: true,
      message: 'SEO settings updated successfully',
      data: settings.seo
    });
  } catch (error) {
    console.error('Error updating SEO settings:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error while updating SEO settings',
      error: error.message
    });
  }
};

// Update notification settings
exports.updateNotificationSettings = async (req, res) => {
  try {
    // Find settings or create default if none exists
    let settings = await Settings.findOne();
    
    if (!settings) {
      settings = await Settings.create({});
    }
    
    // Update notification settings
    settings.notifications = req.body;
    await settings.save();
    
    return res.status(200).json({
      success: true,
      message: 'Notification settings updated successfully',
      data: settings.notifications
    });
  } catch (error) {
    console.error('Error updating notification settings:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error while updating notification settings',
      error: error.message
    });
  }
};

// Update backup settings
exports.updateBackupSettings = async (req, res) => {
  try {
    // Find settings or create default if none exists
    let settings = await Settings.findOne();
    
    if (!settings) {
      settings = await Settings.create({});
    }
    
    // Update backup settings
    settings.backup = req.body;
    await settings.save();
    
    return res.status(200).json({
      success: true,
      message: 'Backup settings updated successfully',
      data: settings.backup
    });
  } catch (error) {
    console.error('Error updating backup settings:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error while updating backup settings',
      error: error.message
    });
  }
};
