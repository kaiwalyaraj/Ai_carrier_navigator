import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch({ channel: 'msedge', headless: true });
  const page = await browser.newPage();
  
  console.log('Testing Roadmap Flowchart structure...');
  await page.goto('http://localhost:3000/?tab=flowchart&roadmap=role-fullstack-dev');
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(1000);

  // 1. Verify sections rendered
  const sections = await page.locator('text=01. High School Foundations').count();
  console.log('Section 01 presence:', sections > 0);

  // 2. Verify nodes rendered
  const nodes = await page.locator('[data-node-id]').count();
  console.log('Total topic nodes on canvas:', nodes);

  // 3. Click HTML node and verify related prerequisites in drawer
  const htmlNode = page.locator('[data-node-id="sk-html-css"]');
  await htmlNode.click();
  await page.waitForTimeout(800);

  const unlocksNext = await page.locator('text=Unlocks Next In Roadmap').isVisible();
  console.log('Prerequisite/Downstream navigation visible in drawer:', unlocksNext);

  // 4. Click related downstream node inside drawer (JavaScript)
  const jsBtn = page.locator('button:has-text("JavaScript")').first();
  if (await jsBtn.isVisible()) {
    await jsBtn.click();
    await page.waitForTimeout(800);
    const newDrawerTitle = await page.locator('h2').last().textContent();
    console.log('Navigated via drawer to related node:', newDrawerTitle);
  }

  // 5. Test another distinct roadmap (AI Engineer)
  await page.goto('http://localhost:3000/?tab=flowchart&roadmap=role-ai-engineer');
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(1000);
  const aiNodes = await page.locator('[data-node-id]').count();
  console.log('AI Engineer roadmap topic nodes:', aiNodes);

  // 6. Test Aerospace Avionics roadmap
  await page.goto('http://localhost:3000/?tab=flowchart&roadmap=role-aerospace-avionics');
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(1000);
  const aeroNodes = await page.locator('[data-node-id]').count();
  console.log('Aerospace Avionics roadmap topic nodes:', aeroNodes);

  await page.screenshot({ path: 'C:/Users/pc/.gemini/antigravity-cli/brain/35406cd9-009c-4efb-9770-1cbf52bb6e65/screenshots/roadmap_sh/10_phase2_core_engine_repair.png' });
  console.log('Phase 2 browser test screenshot saved.');

  await browser.close();
})();
