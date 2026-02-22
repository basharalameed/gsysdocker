const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const GroupSession = sequelize.define('GroupSession', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    topic: {
        type: DataTypes.STRING,
        allowNull: false
    },
    target_category: { // e.g. "10-A", "At-risk students"
        type: DataTypes.STRING,
        allowNull: false
    },
    objectives: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    procedures: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    evaluation: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    follow_up: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    // We can store a list of student IDs or names if needed
    participants_count: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    }
});

module.exports = GroupSession;
