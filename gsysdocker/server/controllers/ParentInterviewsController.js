const { ParentInterview, Student } = require('../models');

class ParentInterviewsController {

    static async createInterview(req, res) {
        try {
            const counselorId = 1; // Hardcoded
            const interview = await ParentInterview.create({
                ...req.body,
                counselor_id: counselorId
            });
            res.status(201).json({ success: true, data: interview });
        } catch (error) {
            console.error('Create Interview Error:', error);
            res.status(500).json({ success: false, message: 'Server Error' });
        }
    }

    static async getInterviews(req, res) {
        try {
            const interviews = await ParentInterview.findAll({
                include: [{ model: Student, attributes: ['name'] }],
                order: [['date', 'DESC']]
            });
            res.json({ success: true, data: interviews });
        } catch (error) {
            res.status(500).json({ success: false, message: 'Server Error' });
        }
    }
}

module.exports = ParentInterviewsController;
