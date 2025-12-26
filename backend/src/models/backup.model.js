const mongoose = require('mongoose');

const backupSchema = new mongoose.Schema({
  date: {
    type: Date,
    default: Date.now
  },
  size: {
    type: String,
    required: true
  },
  type: {
    type: String,
    enum: ['Full', 'Partial'],
    default: 'Full'
  },
  path: {
    type: String,
    required: true
  },
  filename: {
    type: String,
    required: true
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
}, { timestamps: true });

const Backup = mongoose.model('Backup', backupSchema);

module.exports = Backup;
