const express = require('express');
const {
  uploadFile,
  uploadMultipleFiles,
  deleteFile
} = require('../controllers/upload.controller');
const upload = require('../middleware/upload.middleware');

const router = express.Router();

const { protect, authorize } = require('../middleware/auth.middleware');

router.post('/', protect, authorize('admin'), upload.single('file'), uploadFile);
router.post('/multiple', protect, authorize('admin'), upload.array('files', 10), uploadMultipleFiles);
router.delete('/:filename', protect, authorize('admin'), deleteFile);

module.exports = router;
