const axios = require('axios');

const API_URL = 'http://localhost:5000/api';

async function testStudentManagement() {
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
        console.log('✓ Admin logged in successfully\n');

        // 2. Get first school
        console.log('2. Getting schools...');
        const schoolsResponse = await axios.get(`${API_URL}/schools`, {
            headers: { Authorization: `Bearer ${token}` }
        });
        const firstSchool = schoolsResponse.data.data[0];
        console.log(`✓ Found school: ${firstSchool.name} (ID: ${firstSchool.id})\n`);

        // 3. Get students for this school
        console.log(`3. Getting students for school ${firstSchool.id}...`);
        const studentsResponse = await axios.get(`${API_URL}/schools/${firstSchool.id}/students`, {
            headers: { Authorization: `Bearer ${token}` }
        });
        console.log(`✓ Students count: ${studentsResponse.data.data.length}`);
        if (studentsResponse.data.data.length > 0) {
            console.log('First student:', studentsResponse.data.data[0]);
        }
        console.log();

        // 4. Try to add a student
        console.log(`4. Adding a test student to school ${firstSchool.id}...`);
        const newStudent = {
            school_id: firstSchool.id,
            name: 'طالب تجريبي',
            grade: 'الصف الأول',
            section: 'أ',
            gender: 'Male',
            parent_name: 'ولي الأمر',
            parent_phone: '07701234567'
        };

        const addStudentResponse = await axios.post(
            `${API_URL}/schools/${firstSchool.id}/students`,
            newStudent,
            { headers: { Authorization: `Bearer ${token}` } }
        );
        console.log('✓ Student added successfully');
        console.log('New student:', addStudentResponse.data.data);

    } catch (error) {
        console.error('\n❌ Error:', error.response?.data || error.message);
        console.error('Status:', error.response?.status);
        console.error('URL:', error.config?.url);
    }
}

testStudentManagement();
