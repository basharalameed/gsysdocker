const axios = require('axios');

async function testSpecialCases() {
    const baseUrl = 'http://localhost:5000/api/special-cases';
    const studentId = 1; // Assuming Student 1 exists

    // 1. Test Talented Case
    try {
        const res1 = await axios.post(baseUrl, {
            student_id: studentId,
            case_type: 'Talented',
            details: { talent_type: 'Mathematics', services: 'Math Olympiad' },
            procedures_taken: 'Enrolled in advanced program'
        });
        console.log('✅ Create Talented Case success:', res1.data.success);
    } catch (error) {
        console.error('❌ Talented Case Failed:', error.message);
        if (error.response) console.error(JSON.stringify(error.response.data, null, 2));
    }

    // 2. Test Academic Delay
    try {
        const res2 = await axios.post(baseUrl, {
            student_id: studentId,
            case_type: 'Academic Delay',
            details: { subject: 'Reading', reason: 'Dyslexia' },
            procedures_taken: 'Remedial classes'
        });
        console.log('✅ Create Delay Case success:', res2.data.success);
    } catch (error) {
        console.error('❌ Delay Case Failed:', error.message);
        if (error.response) console.error(JSON.stringify(error.response.data, null, 2));
    }
}

testSpecialCases();
