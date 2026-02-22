const axios = require('axios');

const API_URL = 'http://localhost:5000/api';

async function testSchoolsAPI() {
    try {
        // 1. Login as Admin
        console.log('1. Logging in as Admin...');
        const loginResponse = await axios.post(`${API_URL}/auth/login`, {
            email: 'admin',
            password: '123456'
        }).catch(err => {
            return axios.post(`${API_URL}/auth/login`, { email: 'admin', password: '123' });
        });

        const token = loginResponse.data.data.token;
        console.log('✓ Admin logged in successfully');

        // 2. Test GET schools
        console.log('\n2. Testing GET /api/schools...');
        const getResponse = await axios.get(`${API_URL}/schools`, {
            headers: { Authorization: `Bearer ${token}` }
        });
        console.log('✓ GET schools successful');
        console.log('Schools count:', getResponse.data.data.length);

        // 3. Test POST school
        console.log('\n3. Testing POST /api/schools...');
        const testSchool = {
            name: 'مدرسة الاختبار',
            address: 'بغداد - الكرادة',
            grades: [
                {
                    stage: "المرحلة الابتدائية",
                    grades: ["الصف الأول", "الصف الثاني"]
                }
            ],
            sections: ["أ", "ب"],
            facilities: [
                { type: "classroom", name: "قاعة دراسية", count: 10 }
            ]
        };

        const postResponse = await axios.post(`${API_URL}/schools`, testSchool, {
            headers: { Authorization: `Bearer ${token}` }
        });
        console.log('✓ POST school successful');
        console.log('Created school:', postResponse.data.data);

    } catch (error) {
        console.error('\n❌ Error:', error.response?.data || error.message);
        console.error('Status:', error.response?.status);
        console.error('Headers:', error.response?.headers);
    }
}

testSchoolsAPI();
