const { SpecialCase, Student } = require('../models');

class SpecialCasesController {

    static async createCase(req, res) {
        try {
            const counselorId = 1; // Hardcoded
            const specialCase = await SpecialCase.create({
                ...req.body,
                counselor_id: counselorId
            });
            res.status(201).json({ success: true, data: specialCase });
        } catch (error) {
            console.error('Create Case Error:', error);
            res.status(500).json({ success: false, message: 'Server Error' });
        }
    }

    static async getCases(req, res) {
        try {
            const { type } = req.query;
            const where = {};
            if (type) where.case_type = type;

            const cases = await SpecialCase.findAll({
                where,
                include: [{ model: Student, attributes: ['name', 'grade', 'section'] }],
                order: [['createdAt', 'DESC']]
            });
            res.json({ success: true, data: cases });
        } catch (error) {
            res.status(500).json({ success: false, message: 'Server Error' });
        }
    }
}

module.exports = SpecialCasesController;
