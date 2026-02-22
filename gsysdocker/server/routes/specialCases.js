const express = require('express');
const router = express.Router();
const SpecialCasesController = require('../controllers/SpecialCasesController');
const { authenticateToken } = require('../middleware/authMiddleware');

router.use(authenticateToken);

router.post('/', SpecialCasesController.createCase);
router.get('/', SpecialCasesController.getCases);

module.exports = router;
