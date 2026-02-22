const axios = require('axios');

async function testAuthApi() {
    try {
        const response = await axios.post('http://localhost:5000/api/auth/login', {
            email: 'admin',
            password: '123456'
        });
        console.log('✅ API Response:', JSON.stringify(response.data, null, 2));
    } catch (error) {
        if (error.response) {
            console.log('❌ API Error Response:', error.response.status, error.response.data);
        } else {
            console.log('❌ API Error:', error.message);
        }
    }
}

testAuthApi();
