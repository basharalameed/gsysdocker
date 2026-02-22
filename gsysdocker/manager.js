const express = require('express');
const { exec } = require('child_process');
const path = require('path');
const cors = require('cors');

const app = express();
const port = 3000;

app.use(cors());
app.use(express.static(__dirname));

// API to run the local system
app.get('/api/run-local', (req, res) => {
    console.log('Starting GSystem Local...');
    // Use 'start' to run the batch file in a new window so it doesn't block the manager
    exec('start start_system.bat', (error, stdout, stderr) => {
        if (error) {
            console.error(`Error: ${error.message}`);
            return res.status(500).json({ success: false, message: error.message });
        }
        res.json({ success: true, message: 'System starting in a new window...' });
    });
});

// API for health check of the manager itself
app.get('/api/manager-health', (req, res) => {
    res.json({ status: 'running', timestamp: new Date() });
});

app.listen(port, () => {
    console.log('-----------------------------------------');
    console.log(`GSystem Manager is running!`);
    console.log(`Open your browser at: http://localhost:${port}/GSysManager.html`);
    console.log('-----------------------------------------');
});
