const express = require('express');
const router = express.Router();
const SchoolsController = require('../controllers/SchoolsController');
const StudentsController = require('../controllers/StudentsController');
const { authenticateToken, authorizeRole } = require('../middleware/authMiddleware');

// School routes (Admin only)
router.get('/', authenticateToken, authorizeRole(['Admin']), SchoolsController.getAllSchools);
router.get('/:id', authenticateToken, authorizeRole(['Admin']), SchoolsController.getSchoolDetails);
router.post('/', authenticateToken, authorizeRole(['Admin']), SchoolsController.createSchool);
router.put('/:id', authenticateToken, authorizeRole(['Admin']), SchoolsController.updateSchool);
router.delete('/:id', authenticateToken, authorizeRole(['Admin']), SchoolsController.deleteSchool);

// School students routes
router.get('/:id/students', authenticateToken, authorizeRole(['Admin']), SchoolsController.getSchoolStudents);

// Student routes (Admin only)
router.post('/:id/students', authenticateToken, authorizeRole(['Admin']), StudentsController.createStudent);
router.put('/students/:id', authenticateToken, authorizeRole(['Admin']), StudentsController.updateStudent);
router.delete('/students/:id', authenticateToken, authorizeRole(['Admin']), StudentsController.deleteStudent);

module.exports = router;
