const express = require('express');
const {
  getLeads,
  getLead,
  createLead,
  updateLead,
  updateLeadStatus,
  deleteLead,
  getAnalytics,
} = require('../controllers/leadController');
const { protect, adminOnly } = require('../middleware/auth');

const router = express.Router();

// All lead routes require authentication
router.use(protect);

// Analytics route
router.get('/analytics', getAnalytics);

// CRUD routes
router.get('/', getLeads);
router.get('/:id', getLead);
router.post('/', createLead);
router.put('/:id', updateLead);
router.patch('/:id/status', updateLeadStatus);
router.delete('/:id', deleteLead);

module.exports = router;
