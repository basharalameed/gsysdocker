const { Student, CounselingSession, CaseStudy, User } = require('../models');
const { Op } = require('sequelize');

class CounselingController {
    // Search students for dropdown
    static async searchStudents(req, res) {
        try {
            const { query } = req.query;
            const students = await Student.findAll({
                where: {
                    name: { [Op.like]: `%${query}%` }
                },
                limit: 10
            });
            res.json({ success: true, data: students });
        } catch (error) {
            console.error('Search failed:', error);
            res.status(500).json({ success: false, message: 'Search failed' });
        }
    }

    // --- Counseling Session Methods ---

    static async createSession(req, res) {
        try {
            // Hardcoded counselor_id for now
            const counselorId = 1;
            const session = await CounselingSession.create({
                ...req.body,
                counselor_id: counselorId
            });
            res.status(201).json({ success: true, data: session });
        } catch (error) {
            console.error('Create Session Error:', error);
            res.status(500).json({ success: false, message: 'Failed to create session' });
        }
    }

    static async getSessions(req, res) {
        try {
            const sessions = await CounselingSession.findAll({
                include: [{ model: Student, attributes: ['name', 'grade', 'section'] }],
                order: [['date', 'DESC']]
            });
            res.json({ success: true, data: sessions });
        } catch (error) {
            res.status(500).json({ success: false, message: 'Failed to fetch sessions' });
        }
    }

    // --- Case Study Methods ---

    static async createCaseStudy(req, res) {
        try {
            const counselorId = 1;
            const caseStudy = await CaseStudy.create({
                ...req.body,
                counselor_id: counselorId
            });
            res.status(201).json({ success: true, data: caseStudy });
        } catch (error) {
            console.error('Create Case Error:', error);
            res.status(500).json({ success: false, message: 'Failed to create case study' });
        }
    }

    static async getCaseStudies(req, res) {
        try {
            const cases = await CaseStudy.findAll({
                include: [{ model: Student, attributes: ['name'] }]
            });
            res.json({ success: true, data: cases });
        } catch (error) {
            res.status(500).json({ success: false, message: 'Failed to fetch case studies' });
        }
    }
}

module.exports = CounselingController;
