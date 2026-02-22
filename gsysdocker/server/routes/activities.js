const express = require('express');
const router = express.Router();
const ActivityLogController = require('../controllers/ActivityLogController');
const { authenticateToken } = require('../middleware/authMiddleware');

router.use(authenticateToken);

router.post('/', ActivityLogController.create);
router.get('/', ActivityLogController.getAll);
router.get('/user/:userId', ActivityLogController.getByUser);
router.delete('/:id', ActivityLogController.delete);

module.exports = router;
