const express = require('express');
const router = express.Router();
const CounselingController = require('../controllers/CounselingController');
const { authenticateToken } = require('../middleware/authMiddleware');

router.use(authenticateToken);

// Helper for student search
router.get('/students/search', CounselingController.searchStudents);

// Sessions
router.post('/sessions', CounselingController.createSession);
router.get('/sessions', CounselingController.getSessions);

// Case Studies
router.post('/cases', CounselingController.createCaseStudy);
router.get('/cases', CounselingController.getCaseStudies);

module.exports = router;
