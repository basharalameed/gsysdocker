const axios = require('axios');

async function testApi() {
    const baseUrl = 'http://localhost:5000/api/activities';

    // 1. Test POST (Create)
    try {
        const postRes = await axios.post(baseUrl, {
            date: '2026-02-08',
            module_type: 'Daily Operations',
            classes: ['10-A'],
            activity_details: ['Test Activity 1', 'Test Activity 2'],
            location: 'Test Location',
            notes: 'Automated Test Note'
        });
        console.log('✅ POST /api/activities success:', postRes.data.success);
        console.log('   Data:', postRes.data.data.activity_details);
    } catch (error) {
        console.error('❌ POST failed:', error.message);
    }

    // 2. Test GET (Read)
    try {
        const getRes = await axios.get(baseUrl);
        console.log('✅ GET /api/activities success:', getRes.data.success);
        console.log('   Total Logs:', getRes.data.data.length);
    } catch (error) {
        console.error('❌ GET failed:', error.message);
    }
}

testApi();
