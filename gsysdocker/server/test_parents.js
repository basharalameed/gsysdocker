const axios = require('axios');

async function testParents() {
    const baseUrl = 'http://localhost:5000/api/parents';
    const studentId = 1; // Assuming Student 1 exists

    // Test Create Interview
    try {
        const res = await axios.post(baseUrl, {
            student_id: studentId,
            date: '2026-02-12',
            interview_type: 'Summon',
            category: 'Academic',
            topic: 'Low Grades',
            procedures: 'Agreed on study plan',
            outcomes: 'Follow up next week',
            parent_signature: 'data:image/png;base64,mocksignature'
        });
        console.log('✅ Create Parent Interview success:', res.data.success);
    } catch (error) {
        console.error('❌ Parent Interview Failed:', error.message);
        if (error.response) console.error(JSON.stringify(error.response.data, null, 2));
    }
}

testParents();
