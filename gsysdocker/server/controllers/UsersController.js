const { User, School } = require('../models');
const bcrypt = require('bcryptjs');

class UsersController {

    static async getAllUsers(req, res) {
        try {
            const users = await User.findAll({
                attributes: ['id', 'username', 'full_name', 'role', 'specialization', 'permissions', 'school_id'],
                include: [{ model: School, attributes: ['name'] }]
            });
            res.json({ success: true, data: users });
        } catch (error) {
            console.error('Get Users Error:', error);
            res.status(500).json({ success: false, message: 'Server Error' });
        }
    }

    static async createUser(req, res) {
        try {
            const { username, password, full_name, role, specialization, permissions, school_id } = req.body;

            // Check if user exists
            const existing = await User.findOne({ where: { username } });
            if (existing) {
                return res.status(400).json({ success: false, message: 'Username already exists' });
            }

            const salt = await bcrypt.genSalt(10);
            const password_hash = await bcrypt.hash(password, salt);

            const newUser = await User.create({
                username,
                password_hash,
                full_name,
                role,
                specialization,
                permissions: permissions ? JSON.stringify(permissions) : '[]',
                school_id: school_id || 1
            });

            res.status(201).json({ success: true, data: newUser });
        } catch (error) {
            console.error('Create User Error:', error);
            res.status(500).json({ success: false, message: 'Server Error' });
        }
    }

    static async updateUser(req, res) {
        try {
            const { id } = req.params;
            const { full_name, role, specialization, password, permissions } = req.body;

            const user = await User.findByPk(id);
            if (!user) {
                return res.status(404).json({ success: false, message: 'User not found' });
            }

            user.full_name = full_name || user.full_name;
            user.role = role || user.role;
            user.specialization = specialization || user.specialization;

            if (permissions) {
                user.permissions = JSON.stringify(permissions);
            }

            if (password) {
                const salt = await bcrypt.genSalt(10);
                user.password_hash = await bcrypt.hash(password, salt);
            }

            await user.save();
            res.json({ success: true, data: user });
        } catch (error) {
            console.error('Update User Error:', error);
            res.status(500).json({ success: false, message: 'Server Error' });
        }
    }



    static async deleteUser(req, res) {
        try {
            const { id } = req.params;
            const user = await User.findByPk(id);
            if (!user) {
                return res.status(404).json({ success: false, message: 'User not found' });
            }

            // Prevent deleting self (handle in frontend mostly, but good here too if we have current user context)
            // For now, allow verify basic logic
            await user.destroy();
            res.json({ success: true, message: 'User deleted' });
        } catch (error) {
            console.error('Delete User Error:', error);
            res.status(500).json({ success: false, message: 'Server Error' });
        }
    }
}

module.exports = UsersController;
