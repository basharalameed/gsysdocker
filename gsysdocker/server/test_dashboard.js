const axios = require('axios');

async function testDashboard() {
    const baseUrl = 'http://localhost:5000/api/dashboard';

    console.log('🚀 Testing Dashboard API...');

    // 1. Test Stats
    try {
        console.log('\n📊 Fetching Stats...');
        const resStats = await axios.get(`${baseUrl}/stats`);
        if (resStats.data.success) {
            console.log('✅ Stats success');
            console.log('   Counts:', resStats.data.data.counts);
            console.log('   Recent Activities:', resStats.data.data.recentActivities.length);
        } else {
            console.error('❌ Stats returned success: false');
        }
    } catch (error) {
        console.error('❌ Stats Request Failed:', error.message);
        if (error.response) console.error(JSON.stringify(error.response.data, null, 2));
    }

    // 2. Test Charts
    try {
        console.log('\n📈 Fetching Charts Data...');
        const resCharts = await axios.get(`${baseUrl}/charts`);
        if (resCharts.data.success) {
            console.log('✅ Charts success');
            console.log('   Cases Distribution:', resCharts.data.data.casesDistribution.length, 'types');
            console.log('   Sessions Trend:', resCharts.data.data.sessionsTrend.length, 'months');
        } else {
            console.error('❌ Charts returned success: false');
        }
    } catch (error) {
        console.error('❌ Charts Request Failed:', error.message);
        if (error.response) console.error(JSON.stringify(error.response.data, null, 2));
    }

    // 3. Test Students List (for Table)
    try {
        console.log('\n🎓 Fetching Students List...');
        const resStudents = await axios.get(`${baseUrl}/students`);
        if (resStudents.data.success) {
            console.log('✅ Students List success');
            console.log('   Total Students:', resStudents.data.data.length);
        } else {
            console.error('❌ Students List returned success: false');
        }
    } catch (error) {
        console.error('❌ Students List Request Failed:', error.message);
        if (error.response) console.error(JSON.stringify(error.response.data, null, 2));
    }
}

testDashboard();
