const { sequelize, School, User } = require('./models');

async function seed() {
    try {
        await sequelize.sync();

        // Check if school exists
        let school = await School.findByPk(1);
        if (!school) {
            school = await School.create({
                name: 'المدرسة النموذجية',
                address: 'عمان, الأردن'
            });
            console.log('✅ Default School created');
        }

        // Check if user exists
        let user = await User.findByPk(1);
        if (!user) {
            user = await User.create({
                username: 'admin',
                password_hash: 'hashed_password_placeholder', // In real app, hash this!
                full_name: 'مدير النظام',
                role: 'Admin',
                school_id: school.id
            });
            console.log('✅ Default User created');
        }

        console.log('🎉 Seeding completed!');
        process.exit(0);
    } catch (error) {
        console.error('❌ Seeding failed:', error);
        process.exit(1);
    }
}

seed();
