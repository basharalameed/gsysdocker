const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const ParentInterview = sequelize.define('ParentInterview', {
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
    interview_type: {
        type: DataTypes.ENUM('Summon', 'Visit', 'Phone'), // Summon = استدعاء, Visit = زيارة, Phone = اتصال
        allowNull: false
    },
    category: {
        type: DataTypes.ENUM('Academic', 'Behavioral', 'Social', 'Other'),
        defaultValue: 'Academic'
    },
    topic: {
        type: DataTypes.STRING,
        allowNull: true
    },
    procedures: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    outcomes: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    parent_signature: {
        type: DataTypes.TEXT, // Base64 string
        allowNull: true
    }
});

module.exports = ParentInterview;
