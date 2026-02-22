const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./database.sqlite');

db.serialize(() => {
    db.all("SELECT name FROM sqlite_master WHERE type='table'", (err, tables) => {
        if (err) {
            console.error(err);
            return;
        }
        console.log('Tables:', tables);

        db.all("PRAGMA table_info(Students)", (err, columns) => {
            if (err) {
                console.error(err);
            } else {
                console.log('Students Table Schema:', columns);
            }
            db.close();
        });
    });
});

