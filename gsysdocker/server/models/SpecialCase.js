const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const SpecialCase = sequelize.define('SpecialCase', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    case_type: {
        type: DataTypes.ENUM('Talented', 'Academic Delay', 'Absence', 'Orphan', 'Health'),
        allowNull: false
    },

    // Common Fields
    procedures_taken: {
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

    // Dynamic Details based on Type
    /*
      Examples:
      - Talented: { talent_type: "Math", services: "..." }
      - Academic Delay: { delay_type: "Reading", reason: "..." }
      - Absence: { absence_type: "Truancy", reason: "..." }
      - Orphan: { loss_type: "Father", living_condition: "..." }
      - Health: { disease_type: "Diabetes", impact: "..." }
    */
    details: {
        type: DataTypes.JSON,
        allowNull: true
    }
});

module.exports = SpecialCase;
