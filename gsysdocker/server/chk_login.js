const axios = require('axios');

const users = ['admin', 'counselor', 'teacher', 'principal'];

async function testAllLoginsAndFetchUsers() {
    let adminToken = null;

    // 1. Test Logins
    for (const username of users) {
        try {
            const response = await axios.post('http://localhost:5000/api/auth/login', {
                email: username,
                password: '123456'
            });
            console.log(`✅ Login Successful for ${username}`);
            if (username === 'admin') {
                adminToken = response.data.data.token;
            }
        } catch (error) {
            console.error(`❌ Login Failed for ${username}:`, error.message);
        }
    }

    // 2. Test Fetch Users (as Admin)
    if (adminToken) {
        try {
            const usersResponse = await axios.get('http://localhost:5000/api/users', {
                headers: { Authorization: `Bearer ${adminToken}` }
            });
            console.log('✅ Fetch Users Successful. Count:', usersResponse.data.data.length);
            usersResponse.data.data.forEach(u => console.log(` - ${u.username} (${u.role})`));
        } catch (error) {
            console.error('❌ Fetch Users Failed:', error.response ? error.response.status : error.message);
        }
    } else {
        console.log('⚠️ Skipping Fetch Users test (Admin login failed)');
    }
}

testAllLoginsAndFetchUsers();
