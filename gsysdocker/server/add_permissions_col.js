const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./database.sqlite');

db.serialize(() => {
    // Add permissions column if it doesn't exist
    // SQLite doesn't support IF NOT EXISTS for ADD COLUMN in all versions/contexts easily with proper error handling in one line always, 
    // but we can try. valid SQL: ALTER TABLE Users ADD COLUMN permissions TEXT DEFAULT '[]';

    db.run("ALTER TABLE Users ADD COLUMN permissions TEXT DEFAULT '[]'", (err) => {
        if (err) {
            if (err.message.includes('duplicate column name')) {
                console.log('Column permissions already exists.');
            } else {
                console.error('Error adding column:', err.message);
            }
        } else {
            console.log('Column permissions added successfully.');
        }
    });
});

db.close();
