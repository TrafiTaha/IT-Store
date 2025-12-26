const express = require('express');
const {
  submitContactForm,
  getContactSubmissions,
  getContactSubmissionsByStatus,
  getContactSubmission,
  updateContactStatus,
  deleteContactSubmission
} = require('../controllers/contact.controller');

const router = express.Router();

const { protect, authorize } = require('../middleware/auth.middleware');

router.post('/', submitContactForm);
router.get('/', protect, authorize('admin'), getContactSubmissions);
router.get('/status/:status', protect, authorize('admin'), getContactSubmissionsByStatus);
router.get('/:id', protect, authorize('admin'), getContactSubmission);
router.put('/:id', protect, authorize('admin'), updateContactStatus);
router.delete('/:id', protect, authorize('admin'), deleteContactSubmission);

module.exports = router;
