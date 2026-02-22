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
        headless: "new",
        args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
    const page = await browser.newPage();
    await page.setViewport({ width: 1280, height: 800 });

    const capture = async (p, name) => {
        console.log(`📸 Capturing ${p}...`);
        try {
            await page.goto(`${BASE_URL}${p}`, { waitUntil: 'domcontentloaded', timeout: 60000 });
            // Wait for network to settle a bit, but don't crash if it doesn't
            try { await page.waitForNetworkIdle({ timeout: 5000 }); } catch (e) { }
            // Wait for 2s fixed delay for animations
            await new Promise(r => setTimeout(r, 2000));
            await page.screenshot({ path: path.join(SCREENSHOT_DIR, name), fullPage: true });
        } catch (err) {
            console.error(`❌ Failed to capture ${p}:`, err.message);
        }
    };

    try {
        // 1. Landing Page (Public)
        await capture('/', 'landing_page.png');

        // 2. Login
        console.log('🔑 Logging in...');
        await page.goto(`${BASE_URL}/login`, { waitUntil: 'domcontentloaded' });
        await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'login.png'), fullPage: true });

        // Type credentials
        await page.type('input[type="text"]', 'admin');
        await page.type('input[type="password"]', 'admin123');

        // Click Login
        await page.click('button[type="submit"]');

        // Wait for navigation to dashboard (URL change)
        try {
            await page.waitForFunction(() => location.pathname.includes('/dashboard'), { timeout: 30000 });
            console.log('✅ Logged in!');
        } catch (e) {
            console.error('❌ Login navigation failed or timed out. Continuing anyway incase we are logged in.');
        }

        // 3. Authenticated Pages
        // 3. Authenticated Pages (Focus on Reports)
        console.log('📸 Capturing Dashboard...');
        await capture('/dashboard', 'dashboard_verified.png');

        console.log('📸 Capturing Reports...');
        await capture('/reports', 'reports_verified.png');

        console.log('🎉 All screenshots captured!');

    } catch (error) {
        console.error('❌ Error during capture:', error);
    } finally {
        await browser.close();
    }
})();
