const axios = require('axios');

const baseUrl = 'http://localhost:5000/api';
let authToken = '';

async function verifySystem() {
    console.log('🚀 Starting Full System Verification V2...');

    try {
        // 1. Health Check
        try {
            await axios.get('http://localhost:5000/');
            console.log('✅ Server Health: OK');
        } catch (e) {
            throw new Error('Server is unreachable on port 5000');
        }

        // 2. Authentication
        console.log('\n--- Authentication ---');
        try {
            const loginRes = await axios.post(`${baseUrl}/auth/login`, {
                email: 'admin', // Controller supports email field acting as username
                password: 'admin123'
            });
            authToken = loginRes.data.data.token;
            console.log('✅ Login: Success');
            // Configure axios defaults
            axios.defaults.headers.common['Authorization'] = `Bearer ${authToken}`;
        } catch (e) {
            console.error('❌ Login Failed:', e.response?.data || e.message);
            throw e;
        }

        // 3. Dashboard
        console.log('\n--- Dashboard ---');
        const statsRes = await axios.get(`${baseUrl}/dashboard/stats`);
        console.log('✅ Dashboard Stats:', statsRes.status === 200 ? 'OK' : 'Failed');

        // 4. Modules Verification

        // Module 1: Activities
        console.log('\n--- Module 1: Activities ---');
        const actRes = await axios.post(`${baseUrl}/activities`, {
            type: 'Routine',
            date: new Date().toISOString().split('T')[0],
            time: '08:00',
            duration: 30,
            activity: 'System Check Activity',
            location: 'Office',
            target_group: 'Students'
        });
        console.log('✅ Create Activity:', actRes.data.success);

        // Module 2: Counseling
        console.log('\n--- Module 2: Counseling ---');
        const searchRes = await axios.get(`${baseUrl}/counseling/students/search?query=`);
        const studentId = searchRes.data.data[0]?.id || 1;
        console.log(`ℹ️ Using Student ID: ${studentId}`);

        const sessionRes = await axios.post(`${baseUrl}/counseling/sessions`, {
            student_id: studentId,
            date: new Date().toISOString().split('T')[0],
            problem_type: 'System Check',
            referral_source: 'Self',
            problem_impact: 'Testing',
            actions_taken: 'Verified'
        });
        console.log('✅ Create Session:', sessionRes.data.success);

        // Module 3: Groups
        console.log('\n--- Module 3: Groups ---');
        const groupRes = await axios.post(`${baseUrl}/groups/sessions`, {
            topic: 'System Check Group',
            target_category: 'All',
            objectives: 'Verify System',
            procedures: 'Automated Test',
            evaluation: 'Pass'
        });
        console.log('✅ Create Group Session:', groupRes.data.success);

        // Module 4: Special Cases
        console.log('\n--- Module 4: Special Cases ---');
        const specialRes = await axios.post(`${baseUrl}/special-cases`, {
            student_id: studentId,
            case_type: 'Other',
            details: { note: 'System Verification Case' },
            procedures_taken: 'Recorded'
        });
        console.log('✅ Create Special Case:', specialRes.data.success);

        // Module 5: Parents
        console.log('\n--- Module 5: Parents ---');
        const parentRes = await axios.post(`${baseUrl}/parents`, {
            student_id: studentId,
            date: new Date().toISOString().split('T')[0],
            interview_type: 'Phone',
            category: 'Academic',
            topic: 'System Check Call',
            procedures: 'Called',
            outcomes: 'Answered'
        });
        console.log('✅ Create Parent Interview:', parentRes.data.success);

        console.log('\n🎉 SYSTEM FULLY OPERATIONAL!');

    } catch (error) {
        console.error('\n❌ CRITICAL FAILURE:', error.message);
        if (error.response) {
            console.error('   Response:', JSON.stringify(error.response.data, null, 2));
        }
    }
}

// Wait a moment for server to ensure it's up before running
setTimeout(verifySystem, 3000);
