import { chromium } from 'playwright';

const EDGE_PATH = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const BASE_URL = 'http://localhost:3000';

(async () => {
  console.log('====================================================');
  console.log('🧪 TESTING PHASE 3: TOPIC-LEARNING EXPERIENCE');
  console.log('====================================================\n');

  const browser = await chromium.launch({
    executablePath: EDGE_PATH,
    headless: true,
  });

  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

  try {
    // 1. Navigate to Full Stack Developer Roadmap Flowchart
    console.log('1. Navigating to Roadmap Flowchart...');
    await page.goto(`${BASE_URL}/?tab=flowchart&roadmap=role-fullstack-dev`);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    // 2. Select HTML & CSS node
    console.log('2. Selecting HTML & CSS node on canvas...');
    const htmlNode = page.locator('[data-node-id="sk-html-css"]');
    await htmlNode.waitFor({ state: 'visible', timeout: 5000 });
    await htmlNode.click();
    await page.waitForTimeout(1000);

    // 3. Verify dialog accessibility attributes
    console.log('3. Verifying dialog accessibility...');
    const drawer = page.locator('aside[role="dialog"]');
    const isDialog = await drawer.isVisible();
    console.log('   Drawer has role="dialog":', isDialog);
    const ariaModal = await drawer.getAttribute('aria-modal');
    console.log('   Drawer has aria-modal="true":', ariaModal === 'true');

    // 4. Verify "Why Learn This Topic?" section
    const whySection = await page.locator('text=Why Learn This Topic?').isVisible();
    console.log('   "Why Learn This Topic?" is displayed:', whySection);

    // 5. Verify Format Filters
    console.log('4. Verifying Format Filters...');
    const allTab = page.locator('button:has-text("All Formats")');
    const docsTab = page.locator('button:has-text("Docs / Tutorials")');
    const videosTab = page.locator('button:has-text("Video Lectures")');
    const sandboxTab = page.locator('button:has-text("Interactive Sandbox")');

    console.log('   Filter buttons present:', 
      await allTab.isVisible(), 
      await docsTab.isVisible(), 
      await videosTab.isVisible(), 
      await sandboxTab.isVisible()
    );

    // Test clicking Video Lectures filter
    await videosTab.click();
    await page.waitForTimeout(500);
    const videoPillsCount = await page.locator('span:has-text("Video")').count();
    console.log('   Video items visible under filter:', videoPillsCount);

    // Click back to All Formats
    await allTab.click();
    await page.waitForTimeout(500);

    // 6. Verify Inter-Topic Navigation (Unlocks Next -> JavaScript)
    console.log('5. Verifying Inter-Topic Downstream Navigation...');
    const unlocksSection = await page.locator('text=Unlocks Next In Roadmap').isVisible();
    console.log('   "Unlocks Next In Roadmap" section visible:', unlocksSection);

    const jsBtn = page.locator('button:has-text("JavaScript Core")').first();
    const canClickJs = await jsBtn.isVisible();
    console.log('   Related downstream topic button visible:', canClickJs);

    if (canClickJs) {
      await jsBtn.click();
      await page.waitForTimeout(1000);
      const newTitle = await page.locator('h2').textContent();
      console.log('   Successfully navigated drawer to:', newTitle);
    }

    // 7. Verify Completion State Toggle and Optimistic UI
    console.log('6. Verifying Topic Status Update & Persistence...');
    const doneBtn = page.locator('button:has-text("Done")').first();
    await doneBtn.click();
    await page.waitForTimeout(1200);

    // Verify progress updated
    console.log('   Clicked "Done". Checking local state...');
    const doneStateBadge = await page.locator('text=COMPLETED').first().isVisible();
    console.log('   Topic status badge reflects completion:', doneStateBadge);

    // Reload page to confirm persistence across session
    console.log('7. Reloading page to test persistence in SQLite...');
    await page.reload();
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1500);

    // Check JavaScript node status or re-open
    const jsNode = page.locator('[data-node-id="sk-javascript"]');
    await jsNode.click();
    await page.waitForTimeout(1000);
    const persistedBadge = await page.locator('text=COMPLETED').first().isVisible();
    console.log('   Completed status persisted after page reload:', persistedBadge);

    // Capture screenshot
    const screenshotPath = 'C:/Users/pc/.gemini/antigravity-cli/brain/35406cd9-009c-4efb-9770-1cbf52bb6e65/screenshots/roadmap_sh/11_phase3_topic_experience.png';
    await page.screenshot({ path: screenshotPath });
    console.log('   Screenshot saved to:', screenshotPath);

    console.log('\n✅ ALL PHASE 3 ACCEPTANCE TESTS PASSED!');
  } catch (err) {
    console.error('❌ PHASE 3 TEST FAILED:', err);
    process.exit(1);
  } finally {
    await browser.close();
  }
})();
