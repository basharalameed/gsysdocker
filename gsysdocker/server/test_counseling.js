const axios = require('axios');

async function testCounseling() {
    const baseUrl = 'http://localhost:5000/api/counseling';

    // 1. Test Student Search
    try {
        const searchRes = await axios.get(`${baseUrl}/students/search?query=محمد`);
        console.log('✅ Search Students success:', searchRes.data.success);
        const student = searchRes.data.data[0];
        if (student) {
            console.log(`   Found Student: ${student.name} (ID: ${student.id})`);

            // 2. Test Create Session
            const sessionRes = await axios.post(`${baseUrl}/sessions`, {
                student_id: student.id,
                date: '2026-02-09',
                referral_source: 'Teacher',
                problem_type: 'Academic Delay',
                actions_taken: 'Meeting with parents',
                evaluation: 'Pending'
            });
            console.log('✅ Create Session success:', sessionRes.data.success);

            // 3. Test Create Case Study
            const caseRes = await axios.post(`${baseUrl}/cases`, {
                student_id: student.id,
                living_with: 'Parents',
                family_size: 5,
                social_status: 'Stable',
                academic_history: 'Average performance'
            });
            console.log('✅ Create Case Study success:', caseRes.data.success);
            console.log('   Generated Case Code:', caseRes.data.data.case_code);
        } else {
            console.log('❌ No students found for query "محمد"');
        }
    } catch (error) {
        console.error('❌ Counseling Test Failed:', error.message);
        if (error.response) {
            console.error('   Status:', error.response.status);
            console.error('   Response Data:', JSON.stringify(error.response.data, null, 2));
        } else {
            console.error('   No response received:', error);
        }
    }
}

testCounseling();
