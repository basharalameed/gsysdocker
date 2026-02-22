const express = require('express');
const router = express.Router();
const DashboardController = require('../controllers/DashboardController');
const { authenticateToken } = require('../middleware/authMiddleware');

router.use(authenticateToken);

router.get('/stats', DashboardController.getStats);
router.get('/charts', DashboardController.getChartsData);
router.get('/students', DashboardController.getAllStudents);

module.exports = router;
