const bcrypt = require('bcryptjs');
const { User } = require('./models');

const commonPasswords = ['admin123', 'password', '123456', '12345678', 'user123', 'admin', '123123'];

async function checkPasswords() {
    const users = await User.findAll();
    console.log('Checking passwords for', users.length, 'users...');

    for (const user of users) {
        let found = false;
        for (const pass of commonPasswords) {
            const match = await bcrypt.compare(pass, user.password_hash).catch(() => false);
            if (match) {
                console.log(`✅ User: ${user.username}, Password: ${pass}`);
                found = true;
                break;
            }
        }
        if (!found) {
            console.log(`❌ User: ${user.username}, Password: [Unknown] (Hash: ${user.password_hash.substring(0, 10)}...)`);
        }
    }
}

checkPasswords().catch(console.error);
