require('dotenv').config();
const { Sequelize } = require('sequelize');

const databaseUrl = process.env.DATABASE_URL;

console.log('Testing connection to:', databaseUrl.replace(/:[^:]*@/, ':****@')); // Hide password in logs

const sequelize = new Sequelize(databaseUrl, {
    dialect: 'postgres',
    protocol: 'postgres',
    logging: false,
    dialectOptions: {
        ssl: {
            require: true,
            rejectUnauthorized: false
        }
    }
});

async function testConnection() {
    try {
        await sequelize.authenticate();
        console.log('Connection has been established successfully.');
        process.exit(0); // Success
    } catch (error) {
        console.error('Unable to connect to the database:', error);
        process.exit(1); // Failure
    }
}

testConnection();
