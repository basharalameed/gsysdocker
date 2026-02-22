const { School, Student } = require('../models');

class SchoolsController {

    // Get all schools with student counts
    static async getAllSchools(req, res) {
        try {
            const schools = await School.findAll({
                attributes: ['id', 'name', 'address', 'grades', 'sections', 'facilities'],
                order: [['name', 'ASC']],
                include: [{
                    model: Student,
                    attributes: ['id']
                }]
            });

            const schoolsWithCounts = schools.map(school => ({
                id: school.id,
                name: school.name,
                address: school.address,
                grades: school.grades ? JSON.parse(school.grades) : [],
                sections: school.sections ? JSON.parse(school.sections) : ["أ", "ب", "ج", "د"],
                facilities: school.facilities ? JSON.parse(school.facilities) : [],
                studentCount: school.Students ? school.Students.length : 0
            }));

            res.json({ success: true, data: schoolsWithCounts });
        } catch (error) {
            console.error('Get Schools Error:', error);
            res.status(500).json({ success: false, message: 'Server Error' });
        }
    }

    // Get single school details
    static async getSchoolDetails(req, res) {
        try {
            const { id } = req.params;
            const school = await School.findByPk(id);

            if (!school) {
                return res.status(404).json({ success: false, message: 'School not found' });
            }

            res.json({
                success: true,
                data: {
                    ...school.toJSON(),
                    grades: school.grades ? JSON.parse(school.grades) : [],
                    sections: school.sections ? JSON.parse(school.sections) : ["أ", "ب", "ج", "د"],
                    facilities: school.facilities ? JSON.parse(school.facilities) : []
                }
            });
        } catch (error) {
            console.error('Get School Details Error:', error);
            res.status(500).json({ success: false, message: 'Server Error' });
        }
    }

    // Create new school
    static async createSchool(req, res) {
        try {
            const { name, address, grades, sections, facilities } = req.body;

            if (!name) {
                return res.status(400).json({ success: false, message: 'School name is required' });
            }

            const newSchool = await School.create({
                name,
                address: address || '',
                grades: grades ? JSON.stringify(grades) : '[]',
                sections: sections ? JSON.stringify(sections) : '["أ", "ب", "ج", "د"]',
                facilities: facilities ? JSON.stringify(facilities) : '[]'
            });

            res.status(201).json({ success: true, data: newSchool });
        } catch (error) {
            console.error('Create School Error:', error);
            res.status(500).json({ success: false, message: 'Server Error' });
        }
    }

    // Update school
    static async updateSchool(req, res) {
        try {
            const { id } = req.params;
            const { name, address, grades, sections, facilities } = req.body;

            const school = await School.findByPk(id);
            if (!school) {
                return res.status(404).json({ success: false, message: 'School not found' });
            }

            if (name) school.name = name;
            if (address !== undefined) school.address = address;
            if (grades) school.grades = JSON.stringify(grades);
            if (sections) school.sections = JSON.stringify(sections);
            if (facilities) school.facilities = JSON.stringify(facilities);

            await school.save();

            res.json({ success: true, data: school });
        } catch (error) {
            console.error('Update School Error:', error);
            res.status(500).json({ success: false, message: 'Server Error' });
        }
    }

    // Delete school
    static async deleteSchool(req, res) {
        try {
            const { id } = req.params;

            const school = await School.findByPk(id);
            if (!school) {
                return res.status(404).json({ success: false, message: 'School not found' });
            }

            // Check if school has students
            const studentCount = await Student.count({ where: { school_id: id } });
            if (studentCount > 0) {
                return res.status(400).json({
                    success: false,
                    message: `Cannot delete school with ${studentCount} students. Please remove students first.`
                });
            }

            await school.destroy();

            res.json({ success: true, message: 'School deleted successfully' });
        } catch (error) {
            console.error('Delete School Error:', error);
            res.status(500).json({ success: false, message: 'Server Error' });
        }
    }

    // Get students by school
    static async getSchoolStudents(req, res) {
        try {
            const { id } = req.params;
            const { grade, section } = req.query;

            const whereClause = { school_id: id };
            if (grade) whereClause.grade = grade;
            if (section) whereClause.section = section;

            const students = await Student.findAll({
                where: whereClause,
                attributes: ['id', 'name', 'grade', 'section', 'parent_name', 'parent_phone', 'gender', 'dob'],
                order: [['grade', 'ASC'], ['section', 'ASC'], ['name', 'ASC']]
            });

            res.json({ success: true, data: students });
        } catch (error) {
            console.error('Get School Students Error:', error);
            res.status(500).json({ success: false, message: 'Server Error' });
        }
    }
}

module.exports = SchoolsController;
