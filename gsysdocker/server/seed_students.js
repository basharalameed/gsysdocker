const { sequelize, Student, School } = require('./models');

async function seedStudents() {
    try {
        const school = await School.findByPk(1);
        if (!school) {
            console.log('❌ Default School not found. Run seed.js first.');
            process.exit(1);
        }

        const students = [
            { name: 'محمد أحمد', grade: '10', section: 'A', gender: 'Male', parent_name: 'أحمد', unique_code: 'ST-001' },
            { name: 'علي محمود', grade: '11', section: 'B', gender: 'Male', parent_name: 'محمود', unique_code: 'ST-002' },
            { name: 'سارة خالد', grade: '12', section: 'A', gender: 'Female', parent_name: 'خالد', unique_code: 'ST-003' },
            { name: 'عبدالله يوسف', grade: '10', section: 'B', gender: 'Male', parent_name: 'يوسف', unique_code: 'ST-004' },
            { name: 'فاطمة عمر', grade: '11', section: 'A', gender: 'Female', parent_name: 'عمر', unique_code: 'ST-005' }
        ];

        for (const s of students) {
            await Student.create({ ...s, school_id: school.id });
        }

        console.log('✅ Created 5 sample students');
        process.exit(0);
    } catch (error) {
        console.error('❌ Seeding students failed:', error);
        process.exit(1);
    }
}

seedStudents();
