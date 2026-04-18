const express = require('express');
const {
  getReports,
  getReportById,
  deleteReport,
} = require('../controllers/reportController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.get('/', protect, getReports);
router.get('/:id', protect, getReportById);
router.delete('/:id', protect, deleteReport);

module.exports = router;
