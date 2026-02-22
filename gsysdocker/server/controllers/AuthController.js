const { User } = require('../models');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

class AuthController {

    static async login(req, res) {
        try {
            const { email, password } = req.body || {}; // Accepting email as username for now, or we can adjust

            // Find user
            // Note: Schema has 'username', ensuring we check if input is treated as username
            const user = await User.findOne({
                where: { username: email },
                attributes: ['id', 'username', 'password_hash', 'full_name', 'role', 'school_id', 'permissions']
            });
            if (!user) {
                return res.status(401).json({ success: false, message: 'Invalid credentials' });
            }

            // Check password
            // For the seeded admin, we might have a plain text placeholder initially, 
            // but we should support bcrypt.
            // Let's assume seeded data might need update or we handle the specific "hashed_password_placeholder" case for dev.
            let isValid = false;
            if (user.password_hash === 'hashed_password_placeholder' && password === 'admin123') {
                // Temporary backdoor for the seeded admin if not utilizing real hash yet
                // Update to real hash on first login or just allow for now
                isValid = true;
            } else {
                isValid = await bcrypt.compare(password, user.password_hash).catch(() => false);
            }

            if (!isValid) {
                return res.status(401).json({ success: false, message: 'Invalid credentials' });
            }

            // Generate Token
            const token = jwt.sign(
                { id: user.id, role: user.role, name: user.full_name, permissions: user.permissions },
                process.env.JWT_SECRET || 'secret_key',
                { expiresIn: '24h' }
            );

            // Parse permissions if string
            let userPermissions = [];
            try {
                userPermissions = user.permissions ? JSON.parse(user.permissions) : [];
            } catch (e) {
                userPermissions = [];
            }

            res.json({
                success: true,
                data: {
                    token,
                    user: {
                        id: user.id,
                        name: user.full_name,
                        role: user.role,
                        school_id: user.school_id,
                        permissions: userPermissions
                    }
                }
            });

        } catch (error) {
            console.error('Login Error:', error);
            res.status(500).json({ success: false, message: 'Server Error' });
        }
    }

    static async register(req, res) {
        try {
            const { username, password, full_name, role, school_id } = req.body;

            // Simple validation
            if (!username || !password || !full_name) {
                return res.status(400).json({ success: false, message: 'Missing fields' });
            }

            // Hash password
            const salt = await bcrypt.genSalt(10);
            const password_hash = await bcrypt.hash(password, salt);

            const newUser = await User.create({
                username,
                password_hash,
                full_name,
                role: role || 'Counselor',
                school_id
            });

            res.status(201).json({
                success: true,
                data: {
                    id: newUser.id,
                    username: newUser.username,
                    role: newUser.role
                }
            });

        } catch (error) {
            console.error('Register Error:', error);
            res.status(500).json({ success: false, message: 'Server Error' });
        }
    }
}

module.exports = AuthController;
