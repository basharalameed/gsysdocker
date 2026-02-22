const axios = require('axios');

async function testUsers() {
    const baseUrl = 'http://localhost:5000/api/users';
    console.log('🚀 Testing Users API...');

    let userId = null;

    // 1. Create User
    const newUsername = `teacher_${Date.now()}`;
    try {
        console.log(`\n➕ Creating User (${newUsername})...`);
        const res = await axios.post(baseUrl, {
            username: newUsername,
            password: 'password123',
            full_name: 'Test Teacher',
            role: 'Teacher',
            specialization: 'Math',
            school_id: 1
        });

        if (res.data.success) {
            console.log('✅ Create success');
            userId = res.data.data.id;
        }
    } catch (error) {
        console.error('❌ Create Failed:', error.message);
        if (error.response) console.log(error.response.data);
    }

    if (!userId) return;

    // 2. Get All Users
    try {
        console.log('\n📋 Fetching All Users...');
        const res = await axios.get(baseUrl);
        if (res.data.success) {
            console.log(`✅ Fetch success. Total users: ${res.data.data.length}`);
            const found = res.data.data.find(u => u.id === userId);
            if (found) console.log('   New user found in list.');
        }
    } catch (error) {
        console.error('❌ Fetch Failed:', error.message);
    }

    // 3. Update User
    try {
        console.log(`\n✏️ Updating User (${userId})...`);
        const res = await axios.put(`${baseUrl}/${userId}`, {
            full_name: 'Updated Teacher Name'
        });
        if (res.data.success && res.data.data.full_name === 'Updated Teacher Name') {
            console.log('✅ Update success');
        }
    } catch (error) {
        console.error('❌ Update Failed:', error.message);
    }

    // 4. Delete User
    try {
        console.log(`\n🗑️ Deleting User (${userId})...`);
        const res = await axios.delete(`${baseUrl}/${userId}`);
        if (res.data.success) {
            console.log('✅ Delete success');
        }
    } catch (error) {
        console.error('❌ Delete Failed:', error.message);
    }
}

testUsers();
