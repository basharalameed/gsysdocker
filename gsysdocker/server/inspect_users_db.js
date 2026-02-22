const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./database.sqlite');

db.serialize(() => {
    db.all("PRAGMA table_info(Users)", (err, columns) => {
        if (err) {
            console.error(err);
        } else {
            console.log('Users Table Schema:', columns);
        }
        db.close();
    });
});
