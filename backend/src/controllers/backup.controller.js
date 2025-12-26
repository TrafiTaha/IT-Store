const Backup = require('../models/backup.model');
const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');
const mongoose = require('mongoose');
const config = require('../config/config');

// Create backup directory if it doesn't exist
const backupDir = path.join(__dirname, '../../backups');
if (!fs.existsSync(backupDir)) {
  fs.mkdirSync(backupDir, { recursive: true });
}

// Get all backups
exports.getBackups = async (req, res) => {
  try {
    const backups = await Backup.find().sort({ date: -1 });

    return res.status(200).json({
      success: true,
      data: backups
    });
  } catch (error) {
    console.error('Error getting backups:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error while getting backups',
      error: error.message
    });
  }
};

// Create a new backup
exports.createBackup = async (req, res) => {
  try {
    const timestamp = new Date().toISOString().replace(/:/g, '-').replace(/\..+/, '');
    const filename = `backup-${timestamp}.gz`;
    const filePath = path.join(backupDir, filename);

    // Get database connection info from config
    const { host, port, name, username, password } = config.db;

    // Create backup command
    let command = '';
    if (username && password) {
      command = `mongodump --host ${host} --port ${port} --db ${name} --username ${username} --password ${password} --archive=${filePath} --gzip`;
    } else {
      command = `mongodump --host ${host} --port ${port} --db ${name} --archive=${filePath} --gzip`;
    }

    // Execute backup command
    exec(command, async (error, stdout, stderr) => {
      if (error) {
        console.error(`Backup error: ${error.message}`);
        return res.status(500).json({
          success: false,
          message: 'Error creating backup',
          error: error.message
        });
      }

      if (stderr) {
        console.error(`Backup stderr: ${stderr}`);
      }

      // Get file size
      const stats = fs.statSync(filePath);
      const fileSizeInBytes = stats.size;
      const fileSizeInMB = (fileSizeInBytes / (1024 * 1024)).toFixed(2);

      // Create backup record in database
      const backup = await Backup.create({
        date: new Date(),
        size: `${fileSizeInMB} MB`,
        type: 'Full',
        path: filePath,
        filename: filename,
        createdBy: req.user ? req.user._id : null
      });

      return res.status(201).json({
        success: true,
        message: 'Backup created successfully',
        data: backup
      });
    });
  } catch (error) {
    console.error('Error creating backup:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error while creating backup',
      error: error.message
    });
  }
};

// Download a backup
exports.downloadBackup = async (req, res) => {
  try {
    const backup = await Backup.findById(req.params.id);

    if (!backup) {
      return res.status(404).json({
        success: false,
        message: 'Backup not found'
      });
    }

    // Check if file exists
    if (!fs.existsSync(backup.path)) {
      return res.status(404).json({
        success: false,
        message: 'Backup file not found'
      });
    }

    // Send file
    res.download(backup.path, backup.filename);
  } catch (error) {
    console.error('Error downloading backup:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error while downloading backup',
      error: error.message
    });
  }
};

// Restore from backup
exports.restoreBackup = async (req, res) => {
  try {
    const backup = await Backup.findById(req.params.id);

    if (!backup) {
      return res.status(404).json({
        success: false,
        message: 'Backup not found'
      });
    }

    // Check if file exists
    if (!fs.existsSync(backup.path)) {
      return res.status(404).json({
        success: false,
        message: 'Backup file not found'
      });
    }

    // Get database connection info from config
    const { host, port, name, username, password } = config.db;

    // Create restore command
    let command = '';
    if (username && password) {
      command = `mongorestore --host ${host} --port ${port} --db ${name} --username ${username} --password ${password} --archive=${backup.path} --gzip --drop`;
    } else {
      command = `mongorestore --host ${host} --port ${port} --db ${name} --archive=${backup.path} --gzip --drop`;
    }

    // Execute restore command
    exec(command, (error, stdout, stderr) => {
      if (error) {
        console.error(`Restore error: ${error.message}`);
        return res.status(500).json({
          success: false,
          message: 'Error restoring backup',
          error: error.message
        });
      }

      if (stderr) {
        console.error(`Restore stderr: ${stderr}`);
      }

      return res.status(200).json({
        success: true,
        message: 'Backup restored successfully'
      });
    });
  } catch (error) {
    console.error('Error restoring backup:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error while restoring backup',
      error: error.message
    });
  }
};

// Delete a backup
exports.deleteBackup = async (req, res) => {
  try {
    const backup = await Backup.findById(req.params.id);

    if (!backup) {
      return res.status(404).json({
        success: false,
        message: 'Backup not found'
      });
    }

    // Delete file if it exists
    if (fs.existsSync(backup.path)) {
      fs.unlinkSync(backup.path);
    }

    // Delete backup record
    await Backup.deleteOne({ _id: backup._id });

    return res.status(200).json({
      success: true,
      message: 'Backup deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting backup:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error while deleting backup',
      error: error.message
    });
  }
};
