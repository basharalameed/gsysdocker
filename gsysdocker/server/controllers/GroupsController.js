const { GroupSession, StaffMeeting } = require('../models');

class GroupsController {
    // --- Group Sessions ---
    static async createSession(req, res) {
        try {
            const session = await GroupSession.create({
                ...req.body,
                counselor_id: req.user.id
            });
            res.status(201).json({ success: true, data: session });
        } catch (error) {
            console.error('Group Session Error:', error);
            res.status(500).json({ success: false, message: 'Server Error' });
        }
    }

    static async getSessions(req, res) {
        try {
            const sessions = await GroupSession.findAll({ order: [['createdAt', 'DESC']] });
            res.json({ success: true, data: sessions });
        } catch (error) {
            res.status(500).json({ success: false, message: 'Server Error' });
        }
    }

    // --- Staff Meetings ---
    static async createMeeting(req, res) {
        try {
            // attendees and topics are passed as JSON arrays
            const meeting = await StaffMeeting.create(req.body);
            res.status(201).json({ success: true, data: meeting });
        } catch (error) {
            console.error('Meeting Error:', error);
            res.status(500).json({ success: false, message: 'Server Error' });
        }
    }

    static async getMeetings(req, res) {
        try {
            const meetings = await StaffMeeting.findAll({ order: [['date', 'DESC']] });
            res.json({ success: true, data: meetings });
        } catch (error) {
            res.status(500).json({ success: false, message: 'Server Error' });
        }
    }
}

module.exports = GroupsController;
