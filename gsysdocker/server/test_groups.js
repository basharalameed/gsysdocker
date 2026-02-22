const axios = require('axios');

async function testGroups() {
    const baseUrl = 'http://localhost:5000/api/groups';

    // 1. Test Create Group Session
    try {
        const sessionRes = await axios.post(`${baseUrl}/sessions`, {
            topic: 'Cyberbullying Awareness',
            target_category: 'Grade 10',
            objectives: 'Understand impact of digital footprint',
            procedures: 'Presentation and Q&A',
            evaluation: 'Positive engagement'
        });
        console.log('✅ Create Group Session success:', sessionRes.data.success);
    } catch (error) {
        console.error('❌ Group Session Failed:', error.message);
        if (error.response) {
            console.error('   Response:', JSON.stringify(error.response.data, null, 2));
        } else {
            console.error('   No response:', error);
        }
    }

    // 2. Test Create Staff Meeting
    try {
        const meetingRes = await axios.post(`${baseUrl}/meetings`, {
            date: '2026-02-10',
            location: 'Staff Room',
            objectives: 'Discuss Exam Schedule',
            attendees: [
                { name: 'Teacher A', subject: 'Math', signature: 'data:image/png;base64,mocksignature' },
                { name: 'Teacher B', subject: 'Science', signature: 'data:image/png;base64,mocksignature2' }
            ]
        });
        console.log('✅ Create Staff Meeting success:', meetingRes.data.success);
        // Verify JSON storage
        if (meetingRes.data.data.attendees.length === 2) {
            console.log('   Attendees JSON saved correctly');
        }
    } catch (error) {
        console.error('❌ Staff Meeting Failed:', error.message);
        if (error.response) {
            console.error('   Response:', JSON.stringify(error.response.data, null, 2));
        } else {
            console.error('   No response:', error);
        }
    }
}

testGroups();
