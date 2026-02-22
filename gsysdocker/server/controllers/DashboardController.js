const { Student, SpecialCase, CounselingSession, ParentInterview, ActivityLog } = require('../models');
const { sequelize } = require('../models');

class DashboardController {

    static async getStats(req, res) {
        try {
            // Parallelize queries for performance
            const [
                totalStudents,
                totalCases,
                totalSessions,
                totalInterviews,
                recentActivities
            ] = await Promise.all([
                Student.count(),
                SpecialCase.count(),
                CounselingSession.count(),
                ParentInterview.count(),
                ActivityLog.findAll({
                    limit: 5,
                    order: [['createdAt', 'DESC']]
                })
            ]);

            res.json({
                success: true,
                data: {
                    counts: {
                        students: totalStudents,
                        specialCases: totalCases,
                        sessions: totalSessions,
                        interviews: totalInterviews
                    },
                    recentActivities
                }
            });
        } catch (error) {
            console.error('Dashboard Stats Error:', error);
            res.status(500).json({ success: false, message: 'Server Error' });
        }
    }

    static async getChartsData(req, res) {
        try {
            // 1. Special Cases by Type
            const casesByType = await SpecialCase.findAll({
                attributes: [
                    'case_type',
                    [sequelize.fn('COUNT', sequelize.col('case_type')), 'count']
                ],
                group: ['case_type']
            });

            // 2. Sessions by Month (Simple implementation for now)
            const sessions = await CounselingSession.findAll({
                attributes: ['date']
            });

            // Process sessions in JS to group by month
            const sessionsByMonth = sessions.reduce((acc, session) => {
                const month = new Date(session.date).toLocaleString('default', { month: 'short' });
                acc[month] = (acc[month] || 0) + 1;
                return acc;
            }, {});

            const sessionsChartData = Object.entries(sessionsByMonth).map(([name, value]) => ({ name, value }));

            res.json({
                success: true,
                data: {
                    casesDistribution: casesByType,
                    sessionsTrend: sessionsChartData
                }
            });
        } catch (error) {
            console.error('Dashboard Charts Error:', error);
            res.status(500).json({ success: false, message: 'Server Error' });
        }
    }

    static async getAllStudents(req, res) {
        try {
            const students = await Student.findAll({
                order: [['grade', 'ASC'], ['section', 'ASC'], ['name', 'ASC']]
            });
            res.json({ success: true, data: students });
        } catch (error) {
            console.error('Get All Students Error:', error);
            res.status(500).json({ success: false, message: 'Server Error' });
        }
    }
}

module.exports = DashboardController;
