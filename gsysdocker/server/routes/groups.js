const express = require('express');
const router = express.Router();
const GroupsController = require('../controllers/GroupsController');
const { authenticateToken } = require('../middleware/authMiddleware');

router.use(authenticateToken);

// Group Sessions
router.post('/sessions', GroupsController.createSession);
router.get('/sessions', GroupsController.getSessions);

// Staff Meetings
router.post('/meetings', GroupsController.createMeeting);
router.get('/meetings', GroupsController.getMeetings);

module.exports = router;
