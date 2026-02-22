require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { sequelize } = require('./models');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Basic Route
app.get('/', (req, res) => {
    res.send('Digital Guidance System API is running');
});

// Import Routes
const apiRouter = express.Router();

// Debug Middleware
apiRouter.use((req, res, next) => {
    console.log(`[Request] ${req.method} ${req.url}`);
    next();
});

// Health Check
apiRouter.get('/health', async (req, res) => {
    try {
        await sequelize.authenticate();
        res.json({ status: 'ok', database: 'connected', timestamp: new Date() });
    } catch (error) {
        console.error('Health Check DB Error:', error);
        res.status(500).json({ status: 'error', database: 'disconnected', error: error.message });
    }
});

// Diagnostic Check
apiRouter.get('/diagnostic', (req, res) => {
    res.json({
        db_url_set: !!process.env.DATABASE_URL,
        jwt_secret_set: !!process.env.JWT_SECRET,
        node_env: process.env.NODE_ENV,
        node_version: process.version,
        now: new Date().toISOString()
    });
});

apiRouter.use('/activities', require('./routes/activities'));
apiRouter.use('/counseling', require('./routes/counseling'));
apiRouter.use('/groups', require('./routes/groups'));
apiRouter.use('/special-cases', require('./routes/specialCases'));
apiRouter.use('/parents', require('./routes/parents'));
apiRouter.use('/dashboard', require('./routes/dashboard'));
apiRouter.use('/auth', require('./routes/auth'));
apiRouter.use('/users', require('./routes/users'));
apiRouter.use('/schools', require('./routes/schools'));

// Mount API Router at different paths to handle local and Netlify environments
app.use('/api', apiRouter);
app.use('/.netlify/functions/api', apiRouter); // For Netlify Functions
app.use('/', apiRouter); // Fallback if prefix is stripped completely

// Sync Database and Start Server
if (require.main === module) {
    sequelize.sync().then(() => {
        console.log('Database synced successfully');
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    }).catch(err => {
        console.error('Failed to sync database:', err);
    });
}

module.exports = app;
