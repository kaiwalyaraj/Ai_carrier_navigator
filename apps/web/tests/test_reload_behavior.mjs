import { chromium } from 'playwright';

const EDGE_PATH = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const BASE_URL = 'http://localhost:3000';

(async () => {
  console.log('================================================================');
  console.log('🧪 VERIFYING RELOAD BEHAVIOR & ZERO ASSESSMENT POPUP');
  console.log('================================================================\n');

  const browser = await chromium.launch({
    executablePath: EDGE_PATH,
    headless: true,
  });

  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

  try {
    // 1. Navigate to the main deck
    console.log('1. Navigating to Main Deck (http://localhost:3000/)...');
    await page.goto(BASE_URL);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    // Verify main deck is visible
    let mainDeckVisible = await page.locator('text=45 Modern Career Trajectories').isVisible();
    console.log('   Main deck is visible on initial load:', mainDeckVisible);
    if (!mainDeckVisible) {
      // If landing was active, launch GPS to enter main deck
      const launchBtn = page.locator('button:has-text("Launch My Personalized Career GPS")');
      if (await launchBtn.isVisible()) {
        await launchBtn.click();
        await page.waitForTimeout(1000);
      }
    }

    // 2. Test Reload 1
    console.log('\n2. Reloading page (Test #1)...');
    await page.reload();
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(800);

    // Verify assessment modal is NOT open
    let modalVisible = await page.locator('text=Triple-Entry Career Trajectory Engine').isVisible();
    let landingVisible = await page.locator('text=Which best describes where you are right now?').isVisible();
    mainDeckVisible = await page.locator('text=45 Modern Career Trajectories').isVisible();

    console.log('   Assessment modal open:', modalVisible, '(Expected: false)');
    console.log('   Landing calibration open:', landingVisible, '(Expected: false)');
    console.log('   Main deck visible:', mainDeckVisible, '(Expected: true)');

    if (modalVisible || landingVisible) {
      throw new Error('Assessment or landing calibration popped up on reload!');
    }

    // 3. Test Reload 2 while on Skill-Gap tab
    console.log('\n3. Switching to Skill-Gap Audit tab and reloading (Test #2)...');
    const skillGapNav = page.locator('button:has-text("Skill Gap")').first();
    await skillGapNav.click();
    await page.waitForTimeout(600);

    await page.reload();
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(800);

    modalVisible = await page.locator('text=Triple-Entry Career Trajectory Engine').isVisible();
    landingVisible = await page.locator('text=Which best describes where you are right now?').isVisible();
    const skillGapActive = await page.locator('text=Skill-Gap Audit').first().isVisible();

    console.log('   Assessment modal open:', modalVisible, '(Expected: false)');
    console.log('   Landing calibration open:', landingVisible, '(Expected: false)');
    console.log('   Skill-Gap Audit tab active:', skillGapActive, '(Expected: true)');

    if (modalVisible || landingVisible || !skillGapActive) {
      throw new Error('Unexpected view or popup on reload from Skill-Gap tab!');
    }

    // 4. Test Reload 3 while on Roadmap Flowchart tab
    console.log('\n4. Switching to Roadmap tab and reloading (Test #3)...');
    const roadmapNav = page.locator('button:has-text("Roadmap")').first();
    await roadmapNav.click();
    await page.waitForTimeout(600);

    await page.reload();
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(800);

    modalVisible = await page.locator('text=Triple-Entry Career Trajectory Engine').isVisible();
    landingVisible = await page.locator('text=Which best describes where you are right now?').isVisible();
    const roadmapActive = (await page.locator('[data-node-id]').count()) > 0;

    console.log('   Assessment modal open:', modalVisible, '(Expected: false)');
    console.log('   Landing calibration open:', landingVisible, '(Expected: false)');
    console.log('   Roadmap canvas active:', roadmapActive, '(Expected: true)');

    if (modalVisible || landingVisible || !roadmapActive) {
      throw new Error('Unexpected view or popup on reload from Roadmap tab!');
    }

    console.log('\n================================================================');
    console.log('🎉 RELOAD VERIFICATION SUCCESSFUL: ZERO POPUP / FLASH DETECTED');
    console.log('================================================================');
  } catch (err) {
    console.error('\n❌ RELOAD VERIFICATION FAILED:', err);
    process.exit(1);
  } finally {
    await browser.close();
  }
})();
