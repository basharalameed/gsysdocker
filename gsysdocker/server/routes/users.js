const express = require('express');
const router = express.Router();
const UsersController = require('../controllers/UsersController');
const { authenticateToken, authorizeRole } = require('../middleware/authMiddleware');

router.use(authenticateToken);
router.use(authorizeRole(['Admin']));

router.get('/', UsersController.getAllUsers);
router.post('/', UsersController.createUser);
router.put('/:id', UsersController.updateUser);
router.delete('/:id', UsersController.deleteUser);

module.exports = router;
