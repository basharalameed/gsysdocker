const { ActivityLog, User, School } = require('../models');

class ActivityLogController {
    // Create a new activity log
    static async create(req, res) {
        try {
            const { date, type, grade, section, facility_name, activity_details, notes } = req.body;

            // Use authenticated user ID
            const userId = req.user.id;
            // Assuming school_id is also on the user object or defaulting to 1 for now if not present
            const schoolId = req.user.school_id || 1;

            const log = await ActivityLog.create({
                user_id: userId,
                school_id: schoolId,
                date,
                type,
                grade,
                section,
                facility_name,
                activity_details,
                notes
            });

            res.status(201).json({ success: true, data: log });
        } catch (error) {
            console.error('Error creating activity log:', error);
            res.status(500).json({ success: false, message: 'Server Error' });
        }
    }

    // Get all logs with optional date filtering
    static async getAll(req, res) {
        try {
            const { startDate, endDate } = req.query;
            const whereClause = {};

            // If not Admin, restrict to own logs
            if (req.user.role !== 'Admin') {
                whereClause.user_id = req.user.id;
            }

            if (startDate && endDate) {
                const { Op } = require('sequelize');
                whereClause.date = {
                    ...whereClause.date,
                    [Op.between]: [startDate, endDate]
                };
            }

            const logs = await ActivityLog.findAll({
                where: whereClause,
                include: [
                    { model: User, attributes: ['full_name'] },
                    { model: School, attributes: ['name'] }
                ],
                order: [['date', 'DESC']]
            });
            res.json({ success: true, data: logs });
        } catch (error) {
            console.error('Error fetching logs:', error);
            res.status(500).json({ success: false, message: 'Server Error' });
        }
    }

    // Get logs by User
    static async getByUser(req, res) {
        try {
            const { userId } = req.params;
            const logs = await ActivityLog.findAll({
                where: { user_id: userId },
                order: [['date', 'DESC']]
            });
            res.json({ success: true, data: logs });
        } catch (error) {
            res.status(500).json({ success: false, message: 'Server Error' });
        }
    }

    // Delete a log
    static async delete(req, res) {
        try {
            const { id } = req.params;
            const deleted = await ActivityLog.destroy({ where: { id } });
            if (deleted) {
                res.json({ success: true, message: 'Log deleted successfully' });
            } else {
                res.status(404).json({ success: false, message: 'Log not found' });
            }
        } catch (error) {
            res.status(500).json({ success: false, message: 'Server Error' });
        }
    }
}

module.exports = ActivityLogController;
