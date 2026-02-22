const bcrypt = require('bcryptjs');
const { User } = require('./models');

async function resetPasswords() {
    const salt = await bcrypt.genSalt(10);
    const newPassword = '123456';
    const hashedPassword = await bcrypt.hash(newPassword, salt);

    const usersToReset = ['admin', 'userrr', 'user1', 'userA'];

    console.log('Resetting passwords to:', newPassword);

    for (const username of usersToReset) {
        const [updated] = await User.update(
            { password_hash: hashedPassword },
            { where: { username: username } }
        );
        if (updated) {
            console.log(`✅ Reset password for ${username}`);
        } else {
            console.log(`❌ User ${username} not found`);
        }
    }
}

resetPasswords().catch(console.error);
