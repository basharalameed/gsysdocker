const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const User = sequelize.define('User', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    username: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    password_hash: {
        type: DataTypes.STRING,
        allowNull: false
    },
    full_name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    role: {
        type: DataTypes.ENUM('Admin', 'Counselor', 'Teacher', 'Assistant', 'Principal'),
        allowNull: false,
        defaultValue: 'Counselor'
    },
    specialization: {
        type: DataTypes.STRING,
        allowNull: true
    },
    permissions: {
        type: DataTypes.TEXT, // Storing as JSON string
        allowNull: true,
        defaultValue: '[]'
    }
});

module.exports = User;
