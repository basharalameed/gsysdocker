const { User } = require('./models');

async function checkUser() {
    try {
        const users = await User.findAll();
        console.log(`📊 Found ${users.length} users:`);
        users.forEach(u => console.log(` - ID: ${u.id}, Username: '${u.username}', Role: ${u.role}, Hash: '${u.password_hash}'`));
    } catch (error) {
        console.error('❌ DB Check Failed:', error);
    }
}

checkUser();
