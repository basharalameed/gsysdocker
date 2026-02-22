const axios = require('axios');

async function testAuth() {
    const baseUrl = 'http://localhost:5000/api/auth';
    console.log('🚀 Testing Auth API...');

    // 1. Test Login (Admin)
    try {
        console.log('\n🔑 Testing Login (Admin)...');
        // 'admin' is the username from seed.js, 'admin123' is the backdoor password
        const res = await axios.post(`${baseUrl}/login`, {
            email: 'admin',
            password: 'admin123'
        });

        if (res.data.success) {
            console.log('✅ Login success');
            console.log('   Token:', res.data.data.token ? 'Received' : 'Missing');
            console.log('   Role:', res.data.data.user.role);
        } else {
            console.error('❌ Login failed (success: false)');
        }
    } catch (error) {
        console.error('❌ Login Request Failed:', error.message);
        if (error.response) console.log(error.response.data);
    }

    // 2. Test Register (New User)
    const newUsername = `user_${Date.now()}`;
    try {
        console.log(`\n📝 Testing Register (${newUsername})...`);
        const res = await axios.post(`${baseUrl}/register`, {
            username: newUsername,
            password: 'password123',
            full_name: 'Test User',
            role: 'Teacher',
            school_id: 1
        });

        if (res.data.success) {
            console.log('✅ Register success');
            console.log('   ID:', res.data.data.id);
        }
    } catch (error) {
        console.error('❌ Register Request Failed:', error.message);
        if (error.response) console.log(error.response.data);
    }
}

testAuth();
