const express = require('express');
const router = express.Router();
const ParentInterviewsController = require('../controllers/ParentInterviewsController');
const { authenticateToken } = require('../middleware/authMiddleware');

router.use(authenticateToken);

router.post('/', ParentInterviewsController.createInterview);
router.get('/', ParentInterviewsController.getInterviews);

module.exports = router;
