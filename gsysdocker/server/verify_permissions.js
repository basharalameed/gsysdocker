const axios = require('axios');

const API_URL = 'http://localhost:5000/api';

async function testPermissions() {
    try {
        // 1. Login as Admin
        console.log('Logging in as Admin...');
        const adminLogin = await axios.post(`${API_URL}/auth/login`, {
            email: 'admin', // username
            password: '123' // assuming 123 from previous context or 123456
        }).catch(err => {
            // Try 123456 if 123 fails
            return axios.post(`${API_URL}/auth/login`, { email: 'admin', password: '123456' });
        });

        const adminToken = adminLogin.data.data.token;
        console.log('Admin logged in.');

        // 2. Create a restricted user
        const restrictedUser = {
            username: 'restricted_user_' + Date.now(),
            password: '123',
            full_name: 'Restricted User',
            role: 'Counselor',
            specialization: 'General',
            permissions: ['activities'] // Only activities
        };

        console.log('Creating restricted user...', restrictedUser.username);
        await axios.post(`${API_URL}/users`, restrictedUser, {
            headers: { Authorization: `Bearer ${adminToken}` }
        });

        // 3. Login as Restricted User
        console.log('Logging in as Restricted User...');
        const userLogin = await axios.post(`${API_URL}/auth/login`, {
            email: restrictedUser.username,
            password: '123'
        });

        const loggedInUser = userLogin.data.data.user;
        console.log('User Permissions:', loggedInUser.permissions);

        if (JSON.stringify(loggedInUser.permissions) === JSON.stringify(['activities'])) {
            console.log('SUCCESS: Permissions correctly returned.');
        } else {
            console.error('FAILURE: Permissions mismatch.', loggedInUser.permissions);
        }

    } catch (error) {
        console.error('Test Failed:', error.response?.data || error.message);
    }
}

testPermissions();
