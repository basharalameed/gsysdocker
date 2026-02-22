const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./database.sqlite');

const schools = [
    'مدرسة النور الابتدائية',
    'مدرسة الأمل المتوسطة',
    'مدرسة المستقبل الثانوية',
    'مدرسة الفجر الابتدائية',
    'مدرسة النجاح المتوسطة',
    'مدرسة التفوق الثانوية',
    'مدرسة الإبداع الابتدائية',
    'مدرسة العلم المتوسطة',
    'مدرسة المعرفة الثانوية',
    'مدرسة الرواد الابتدائية',
    'مدرسة الأجيال المتوسطة',
    'مدرسة التميز الثانوية',
    'مدرسة الحكمة الابتدائية',
    'مدرسة الفكر المتوسطة',
    'مدرسة الإنجاز الثانوية',
    'مدرسة الطموح الابتدائية',
    'مدرسة النهضة المتوسطة',
    'مدرسة الريادة الثانوية',
    'مدرسة الإشراق الابتدائية',
    'مدرسة التقدم المتوسطة'
];

db.serialize(() => {
    // Clear existing schools first (optional)
    db.run('DELETE FROM Schools WHERE id > 1', (err) => {
        if (err) console.error('Error clearing schools:', err);
    });

    // Insert 20 schools
    const now = new Date().toISOString();
    const stmt = db.prepare('INSERT INTO Schools (name, address, createdAt, updatedAt) VALUES (?, ?, ?, ?)');
    schools.forEach((school, index) => {
        stmt.run(school, `عنوان ${school}`, now, now, (err) => {
            if (err) console.error(`Error inserting ${school}:`, err);
            else console.log(`Inserted: ${school}`);
        });
    });
    stmt.finalize();

    console.log('School seeding complete!');
});

db.close();
