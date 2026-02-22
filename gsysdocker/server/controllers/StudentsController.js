const { Student } = require('../models');

class StudentsController {

    // Create new student
    static async createStudent(req, res) {
        try {
            const { school_id, name, grade, section, gender, dob, parent_name, parent_phone } = req.body;

            if (!name || !grade || !section || !gender || !school_id) {
                return res.status(400).json({
                    success: false,
                    message: 'Name, grade, section, gender, and school are required'
                });
            }

            const newStudent = await Student.create({
                school_id,
                name,
                grade,
                section,
                gender,
                dob: dob || null,
                parent_name: parent_name || null,
                parent_phone: parent_phone || null
            });

            res.status(201).json({ success: true, data: newStudent });
        } catch (error) {
            console.error('Create Student Error:', error);
            res.status(500).json({ success: false, message: 'Server Error' });
        }
    }

    // Update student
    static async updateStudent(req, res) {
        try {
            const { id } = req.params;
            const { name, grade, section, gender, dob, parent_name, parent_phone, school_id } = req.body;

            const student = await Student.findByPk(id);
            if (!student) {
                return res.status(404).json({ success: false, message: 'Student not found' });
            }

            if (name) student.name = name;
            if (grade) student.grade = grade;
            if (section) student.section = section;
            if (gender) student.gender = gender;
            if (dob !== undefined) student.dob = dob;
            if (parent_name !== undefined) student.parent_name = parent_name;
            if (parent_phone !== undefined) student.parent_phone = parent_phone;
            if (school_id) student.school_id = school_id;

            await student.save();

            res.json({ success: true, data: student });
        } catch (error) {
            console.error('Update Student Error:', error);
            res.status(500).json({ success: false, message: 'Server Error' });
        }
    }

    // Delete student
    static async deleteStudent(req, res) {
        try {
            const { id } = req.params;

            const student = await Student.findByPk(id);
            if (!student) {
                return res.status(404).json({ success: false, message: 'Student not found' });
            }

            await student.destroy();

            res.json({ success: true, message: 'Student deleted successfully' });
        } catch (error) {
            console.error('Delete Student Error:', error);
            res.status(500).json({ success: false, message: 'Server Error' });
        }
    }

    // Get all students (for assignment dropdown)
    static async getAllStudents(req, res) {
        try {
            const students = await Student.findAll({
                attributes: ['id', 'name', 'grade', 'section', 'school_id'],
                order: [['name', 'ASC']]
            });

            res.json({ success: true, data: students });
        } catch (error) {
            console.error('Get All Students Error:', error);
            res.status(500).json({ success: false, message: 'Server Error' });
        }
    }
}

module.exports = StudentsController;
