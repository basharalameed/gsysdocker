const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

async function captureScreenshots() {
    // Create output directory
    const outputDir = String.raw`E:\bashar\id screen version`;

    if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
    }

    const browser = await chromium.launch({ headless: false });
    const context = await browser.newContext({
        viewport: { width: 1920, height: 1080 },
        locale: 'ar'
    });
    const page = await context.newPage();

    try {
        console.log('Capturing External Pages...');

        // 1. Landing Page
        console.log('Capturing Landing Page...');
        await page.goto('http://localhost:5173', { waitUntil: 'networkidle' });
        await page.waitForTimeout(2000);
        await page.screenshot({ path: path.join(outputDir, '00-الصفحة_الرئيسية.png'), fullPage: true });

        // 2. Login Page (Before Login)
        console.log('Capturing Login Page...');
        await page.goto('http://localhost:5173/login', { waitUntil: 'networkidle' });
        await page.waitForTimeout(2000);
        await page.screenshot({ path: path.join(outputDir, '00-صفحة_تسجيل_الدخول.png'), fullPage: true });

        // Login as admin
        console.log('Logging in as admin...');
        await page.waitForSelector('input[type="text"]', { timeout: 10000 });
        await page.fill('input[type="text"]', 'admin');
        await page.fill('input[type="password"]', '123456');
        await page.click('button[type="submit"]');
        await page.waitForTimeout(3000);

        // Define Internal pages to capture
        const internalPages = [
            { name: '01-لوحة_التحكم', path: '/dashboard' },
            { name: '02-النشاط_اليومي', path: '/activities' },
            { name: '03-الإرشاد_الفردي', path: '/counseling' },
            { name: '04-التوجيه_الجمعي', path: '/groups' },
            { name: '05-الحالات_الخاصة', path: '/special-cases' },
            { name: '06-أولياء_الأمور', path: '/parents' },
            { name: '07-التقارير', path: '/reports' },
            { name: '08-إدارة_المستخدمين', path: '/users' },
            { name: '09-إدارة_المدارس', path: '/schools' },
            { name: '10-الإعدادات', path: '/settings' }
        ];

        // Capture Internal screenshots
        for (const pageInfo of internalPages) {
            console.log(`Capturing ${pageInfo.name}...`);
            await page.goto(`http://localhost:5173${pageInfo.path}`, { waitUntil: 'networkidle' });
            await page.waitForTimeout(2000);

            const screenshotPath = path.join(outputDir, `${pageInfo.name}.png`);
            await page.screenshot({
                path: screenshotPath,
                fullPage: true
            });
            console.log(`✓ Saved: ${screenshotPath}`);
        }

        console.log('\n✅ All screenshots captured successfully!');
        console.log(`📁 Location: ${outputDir}`);

    } catch (error) {
        console.error('Error:', error);
    } finally {
        await browser.close();
    }
}

captureScreenshots();
