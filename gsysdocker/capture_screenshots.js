const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

const SCREENSHOT_DIR = 'C:\\Users\\070425\\.gemini\\antigravity\\brain\\fded1e3f-ec79-4139-ab65-97e6e60b63af\\screenshots';
const BASE_URL = 'http://localhost:5174';

if (!fs.existsSync(SCREENSHOT_DIR)) {
    fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
}

(async () => {
    console.log('🚀 Launching browser...');
    const browser = await puppeteer.launch({
        headless: "new", // or true, "new" is recommended for newer puppeteer
        args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
    const page = await browser.newPage();

    // Set viewport to a reasonable size
    await page.setViewport({ width: 1280, height: 800 });

    try {
        // 1. Landing Page (Public)
        console.log('📸 Capturing Landing Page...');
        await page.goto(`${BASE_URL}/`, { waitUntil: 'networkidle0' });
        await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'landing_page.png'), fullPage: true });

        // 2. Login
        console.log('🔑 Logging in...');
        await page.goto(`${BASE_URL}/login`, { waitUntil: 'networkidle0' });
        await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'login.png'), fullPage: true });

        // Type credentials
        await page.type('input[type="text"]', 'admin');
        await page.type('input[type="password"]', 'admin123');

        // Click Login and wait for navigation
        await Promise.all([
            page.waitForNavigation({ waitUntil: 'networkidle0' }),
            page.click('button[type="submit"]'),
        ]);

        console.log('✅ Logged in!');

        // 3. Authenticated Pages
        const pages = [
            { path: '/dashboard', name: 'dashboard.png' },
            { path: '/activities', name: 'activities.png' },
            { path: '/counseling', name: 'counseling.png' },
            { path: '/groups', name: 'groups.png' },
            { path: '/special-cases', name: 'special_cases.png' },
            { path: '/parents', name: 'parents.png' },
            { path: '/reports', name: 'reports.png' },
            { path: '/users', name: 'users.png' },
            { path: '/settings', name: 'settings.png' }
        ];

        for (const p of pages) {
            console.log(`📸 Capturing ${p.path}...`);
            try {
                await page.goto(`${BASE_URL}${p.path}`, { waitUntil: 'networkidle0' });
                // Add a small delay for any animations or data fetching
                await new Promise(r => setTimeout(r, 2000));
                await page.screenshot({ path: path.join(SCREENSHOT_DIR, p.name), fullPage: true });
            } catch (err) {
                console.error(`❌ Failed to capture ${p.path}:`, err.message);
            }
        }

        console.log('🎉 All screenshots captured!');

    } catch (error) {
        console.error('❌ Error during capture:', error);
    } finally {
        await browser.close();
    }
})();
