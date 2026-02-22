const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const School = sequelize.define('School', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    address: {
        type: DataTypes.STRING,
        allowNull: true
    },
    grades: {
        type: DataTypes.TEXT,
        allowNull: true,
        defaultValue: '[]'
    },
    sections: {
        type: DataTypes.TEXT,
        allowNull: true,
        defaultValue: '["أ", "ب", "ج", "د"]'
    },
    facilities: {
        type: DataTypes.TEXT,
        allowNull: true,
        defaultValue: '[]'
    }
});

module.exports = School;
