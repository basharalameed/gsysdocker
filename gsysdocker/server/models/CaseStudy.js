const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const crypto = require('crypto');

const CaseStudy = sequelize.define('CaseStudy', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    case_code: {
        type: DataTypes.STRING,
        unique: true,
        // We will generate this via a hook or controller
    },
    // Family Situation
    living_with: {
        type: DataTypes.STRING, // Parents, Father, Mother, Relatives...
        allowNull: true
    },
    family_size: {
        type: DataTypes.INTEGER,
        allowNull: true
    },
    birth_order: {
        type: DataTypes.INTEGER,
        allowNull: true
    },
    parents_education: {
        type: DataTypes.STRING,
        allowNull: true
    },
    parents_job: {
        type: DataTypes.STRING,
        allowNull: true
    },
    social_status: {
        type: DataTypes.ENUM('Stable', 'Divorced', 'Deceased Father', 'Deceased Mother', 'Orphan', 'Other'),
        defaultValue: 'Stable'
    },
    economic_status: {
        type: DataTypes.ENUM('Good', 'Average', 'Poor'),
        allowNull: true
    },

    // Academic & Behavioral
    academic_history: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    behavioral_observations: {
        type: DataTypes.TEXT,
        allowNull: true
    },

    // Analysis
    student_strengths: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    student_weaknesses: {
        type: DataTypes.TEXT,
        allowNull: true
    },

    recommended_plan: {
        type: DataTypes.TEXT,
        allowNull: true
    }
});

// Hook to auto-generate case_code before creation if not exists
CaseStudy.beforeCreate(async (caseStudy) => {
    if (!caseStudy.case_code) {
        // Format: CS-YEAR-RandomHex
        const year = new Date().getFullYear();
        const random = crypto.randomBytes(2).toString('hex').toUpperCase();
        caseStudy.case_code = `CS-${year}-${random}`;
    }
});

module.exports = CaseStudy;
