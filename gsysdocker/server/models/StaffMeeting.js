const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const StaffMeeting = sequelize.define('StaffMeeting', {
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
    location: {
        type: DataTypes.STRING,
        allowNull: true
    },
    objectives: {
        type: DataTypes.TEXT,
        allowNull: true
    },

    // Dynamic JSON Fields
    attendees: {
        /* 
          Array of objects: 
          { name: "Teacher Name", subject: "Math", signature: "base64_string" } 
        */
        type: DataTypes.JSON,
        allowNull: true
    },

    topics: {
        /*
          Array of objects:
          { topic: "Exams", type: "Academic", notes: "...", responsible: "Mr. X" }
        */
        type: DataTypes.JSON,
        allowNull: true
    }
});

module.exports = StaffMeeting;
