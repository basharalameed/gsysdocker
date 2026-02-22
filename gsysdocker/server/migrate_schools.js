const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./database.sqlite');

console.log('Adding new columns to Schools table...');

db.serialize(() => {
    // Add grades column
    db.run('ALTER TABLE Schools ADD COLUMN grades TEXT DEFAULT "[]"', (err) => {
        if (err && !err.message.includes('duplicate column')) {
            console.error('Error adding grades column:', err);
        } else {
            console.log('✓ grades column added/exists');
        }
    });

    // Add sections column
    db.run('ALTER TABLE Schools ADD COLUMN sections TEXT DEFAULT \'["أ", "ب", "ج", "د"]\'', (err) => {
        if (err && !err.message.includes('duplicate column')) {
            console.error('Error adding sections column:', err);
        } else {
            console.log('✓ sections column added/exists');
        }
    });

    // Add facilities column
    db.run('ALTER TABLE Schools ADD COLUMN facilities TEXT DEFAULT "[]"', (err) => {
        if (err && !err.message.includes('duplicate column')) {
            console.error('Error adding facilities column:', err);
        } else {
            console.log('✓ facilities column added/exists');
        }
    });

    console.log('\nMigration complete!');
});

db.close();
