const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const ActivityLog = sequelize.define('ActivityLog', {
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
    type: { // 'Classroom' or 'Facility'
        type: DataTypes.STRING,
        allowNull: false,
        defaultValue: 'Classroom'
    },
    grade: { // 1-6
        type: DataTypes.INTEGER,
        allowNull: true
    },
    section: { // 'A', 'B', 'C', 'D'
        type: DataTypes.STRING,
        allowNull: true
    },
    facility_name: { // 'Yard', 'Computer Lab', 'Science Lab'
        type: DataTypes.STRING,
        allowNull: true
    },
    activity_details: {
        type: DataTypes.TEXT, // Changed to TEXT for simpler description or JSON if needed
        allowNull: true
    },
    notes: {
        type: DataTypes.TEXT,
        allowNull: true
    }
});

module.exports = ActivityLog;
