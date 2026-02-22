const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const CounselingSession = sequelize.define('CounselingSession', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    date: {
        type: DataTypes.DATEONLY,
        defaultValue: DataTypes.NOW,
        allowNull: false
    },
    referral_source: {
        type: DataTypes.ENUM('Self', 'Teacher', 'Parent', 'Admin'),
        defaultValue: 'Self'
    },
    problem_type: { // e.g., Academic, Behavioral, Psychological
        type: DataTypes.STRING,
        allowNull: false
    },
    problem_impact: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    student_perspective: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    actions_taken: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    homework: { // "الواجب البيتي" or follow-up tasks
        type: DataTypes.TEXT,
        allowNull: true
    },
    evaluation: {
        type: DataTypes.TEXT,
        allowNull: true
    }
});

module.exports = CounselingSession;
