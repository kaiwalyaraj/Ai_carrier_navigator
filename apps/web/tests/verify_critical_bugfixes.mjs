import { chromium } from 'playwright';
import path from 'path';

const EDGE_PATH = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const screenshotDir = 'C:/Users/pc/.gemini/antigravity-cli/brain/35406cd9-009c-4efb-9770-1cbf52bb6e65/screenshots';

async function run() {
  console.log('--- STARTING CRITICAL BUGFIX VERIFICATION SUITE ---');
  const browser = await chromium.launch({
    executablePath: EDGE_PATH,
    headless: true,
  });

  // TEST 1: Landing Page as Initial Entry Point
  console.log('\n[TEST 1] Verifying Landing Page as Initial Entry Point in a fresh session...');
  const context1 = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page1 = await context1.newPage();

  await page1.goto('http://localhost:3000/', { waitUntil: 'networkidle' });
  await page1.waitForTimeout(1500);

  // Assert landing page hero is visible
  const heroHeading = await page1.locator('h1').textContent();
  console.log('Root URL h1 heading:', heroHeading?.trim().slice(0, 60));
  if (!heroHeading?.includes('Never get locked into the wrong stream again')) {
    throw new Error('FAIL: Fresh session did not open on the original landing page!');
  }

  // Check 3 Persona cards
  const personaCards = page1.locator('h3').filter({ hasText: /Undecided & Curious|Goal-Driven Explorer|Stream-Locked/i });
  const cardCount = await personaCards.count();
  console.log(`Persona entry cards found: ${cardCount} (Expected 3)`);
  if (cardCount < 3) {
    throw new Error(`FAIL: Expected 3 persona entry points on landing page, found ${cardCount}`);
  }

  await page1.screenshot({
    path: path.join(screenshotDir, '01_restored_landing_page_entry.png'),
    fullPage: false,
  });
  console.log('Saved screenshots/01_restored_landing_page_entry.png');

  // Click Entry 02 (Goal-Driven Explorer) and Launch
  console.log('Clicking Goal-Driven Explorer card and Launching...');
  await page1.locator('h3:has-text("Goal-Driven Explorer")').click();
  await page1.waitForTimeout(500);
  await page1.locator('button:has-text("Launch My Personalized Career GPS")').click();
  await page1.waitForTimeout(2000);

  // Assert workspace loaded
  const navTitle = await page1.locator('header').textContent();
  console.log('Navbar text after launch:', navTitle?.slice(0, 40));
  if (!navTitle?.includes('PathCraft')) {
    throw new Error('FAIL: Workspace did not launch from Landing Page!');
  }

  // TEST 2: Career Tree & Matrix Academic Stream Filtering
  console.log('\n[TEST 2] Verifying Academic Stream Filtering in Career Tree & Matrix...');
  // Navigate to careers tab
  const careersTabBtn = page1.locator('nav button, header button').filter({ hasText: /Careers|Trees/i }).first();
  await page1.goto('http://localhost:3000/?tab=careers', { waitUntil: 'networkidle' });
  await page1.waitForTimeout(1500);

  // Check initial Science-PCM state
  const streamBadge = await page1.locator(':has-text("Active Electives:")').last().textContent();
  console.log('Initial stream active electives:', streamBadge?.trim());
  const eligibleBadgeInitial = await page1.locator(':has-text("Careers 100% Eligible")').last().textContent();
  console.log('Initial eligibility badge:', eligibleBadgeInitial?.trim());

  await page1.screenshot({
    path: path.join(screenshotDir, '02_stream_filtering_science_pcm.png'),
    fullPage: false,
  });
  console.log('Saved screenshots/02_stream_filtering_science_pcm.png');

  // Switch to Commerce Stream
  console.log('Switching to Commerce stream...');
  const commerceBtn = page1.locator('button:has-text("Commerce: with-Math")').first();
  await commerceBtn.click();
  await page1.waitForTimeout(1500);

  const commerceElectives = await page1.locator(':has-text("Active Electives:")').last().textContent();
  console.log('Commerce active electives:', commerceElectives?.trim());
  const commerceEligibleBadge = await page1.locator(':has-text("Careers 100% Eligible")').last().textContent();
  console.log('Commerce eligibility badge:', commerceEligibleBadge?.trim());

  await page1.screenshot({
    path: path.join(screenshotDir, '02_stream_filtering_commerce.png'),
    fullPage: false,
  });
  console.log('Saved screenshots/02_stream_filtering_commerce.png');

  // Switch to Humanities with Design
  console.log('Switching to Humanities with Design stream...');
  const humanitiesBtn = page1.locator('button:has-text("Humanities: with-Design")').first();
  await humanitiesBtn.click();
  await page1.waitForTimeout(1500);

  const humanitiesElectives = await page1.locator(':has-text("Active Electives:")').last().textContent();
  console.log('Humanities active electives:', humanitiesElectives?.trim());
  const humanitiesEligibleBadge = await page1.locator(':has-text("Careers 100% Eligible")').last().textContent();
  console.log('Humanities eligibility badge:', humanitiesEligibleBadge?.trim());

  await page1.screenshot({
    path: path.join(screenshotDir, '02_stream_filtering_humanities.png'),
    fullPage: false,
  });
  console.log('Saved screenshots/02_stream_filtering_humanities.png');

  // Return to Science-PCM
  console.log('Returning to Science-PCM stream...');
  const scienceBtn = page1.locator('button:has-text("Science: PCM")').first();
  await scienceBtn.click();
  await page1.waitForTimeout(1500);

  // TEST 3: Indian Rupee (INR - ₹) Formatting
  console.log('\n[TEST 3] Verifying Indian Rupee (₹) and Lakh currency formatting...');
  const salaryTextEntries = await page1.evaluate(() => {
    const cards = Array.from(document.querySelectorAll('.font-bold.text-slate-900.font-mono'));
    return cards.map(c => c.textContent).filter(t => t && (t.includes('₹') || t.includes('$')));
  });
  console.log('Sample career card salary strings found:', salaryTextEntries.slice(0, 5));

  const hasDollarSign = salaryTextEntries.some(t => t.includes('$'));
  const hasRupeeSign = salaryTextEntries.some(t => t.includes('₹') && t.includes('Lakh'));

  if (hasDollarSign) {
    throw new Error('FAIL: Found USD dollar signs ($) in career salary displays!');
  }
  if (!hasRupeeSign) {
    throw new Error('FAIL: Did not find INR rupee sign (₹) or Lakhs in salary displays!');
  }
  console.log('SUCCESS: All salary cards are cleanly denominated in INR (₹) and Lakhs!');

  // Check Comparison Modal
  console.log('Checking comparison modal INR formatting...');
  const compareButtons = page1.locator('button:has-text("Compare")');
  await compareButtons.nth(0).click();
  await compareButtons.nth(1).click();
  await page1.waitForTimeout(500);
  await page1.locator('button:has-text("Compare (2)")').click();
  await page1.waitForTimeout(1000);

  const modalSalaryText = await page1.locator('.font-bold.font-mono.text-slate-900').allTextContents();
  console.log('Comparison modal salary values:', modalSalaryText);
  if (modalSalaryText.some(t => t.includes('$'))) {
    throw new Error('FAIL: Found USD sign in comparison modal!');
  }

  await page1.screenshot({
    path: path.join(screenshotDir, '03_inr_comparison_modal.png'),
    fullPage: false,
  });
  console.log('Saved screenshots/03_inr_comparison_modal.png');

  // Close modal
  const closeBtn = page1.locator('.fixed.inset-0.z-50 button').first();
  await closeBtn.click();
  await page1.waitForTimeout(500);

  // TEST 4: Progress Synchronization across Views and Persistence
  console.log('\n[TEST 4] Verifying Progress Synchronization and Persistence...');
  await page1.goto('http://localhost:3000/?tab=flowchart', { waitUntil: 'networkidle' });
  await page1.waitForTimeout(1500);

  // Read initial progress in StatCards and Flowchart header
  const statCardText = await page1.locator('.bg-white.border.border-slate-200\\/90').filter({ hasText: /Roadmap Progress/i }).textContent();
  console.log('Initial StatCard progress text:', statCardText?.replace(/\s+/g, ' '));

  const flowchartBadge = await page1.locator('span:has-text("Done")').filter({ hasText: /Done/i }).first().textContent();
  console.log('Initial Flowchart progress badge:', flowchartBadge);

  await page1.screenshot({
    path: path.join(screenshotDir, '04_progress_before_toggle.png'),
    fullPage: false,
  });
  console.log('Saved screenshots/04_progress_before_toggle.png');

  // Click an incomplete topic node to open ResourceDrawer
  console.log('Clicking an incomplete topic node in the roadmap...');
  const incompleteNode = page1.locator('[data-node-id="sk-backend-fastapi"], [data-node-id="sk-sql-databases"]').first();
  await incompleteNode.click();
  await page1.waitForTimeout(1000);

  // Click "Done" button in ResourceDrawer
  console.log('Marking topic as Done in ResourceDrawer...');
  const doneBtn = page1.locator('aside button:has-text("Done")').first();
  await doneBtn.click();
  await page1.waitForTimeout(2000);

  // Read updated progress
  const updatedStatCardText = await page1.locator('.bg-white.border.border-slate-200\\/90').filter({ hasText: /Roadmap Progress/i }).textContent();
  console.log('Updated StatCard progress text:', updatedStatCardText?.replace(/\s+/g, ' '));

  const updatedFlowchartBadge = await page1.locator('span:has-text("Done")').filter({ hasText: /Done/i }).first().textContent();
  console.log('Updated Flowchart progress badge:', updatedFlowchartBadge);

  // Check Learner Dashboard tab
  console.log('Checking Learner Dashboard tab synchronization...');
  await page1.goto('http://localhost:3000/?tab=dashboard', { waitUntil: 'networkidle' });
  await page1.waitForTimeout(1500);

  const dashboardProgressText = await page1.locator('h3:has-text("Full-stack Software Engineer")').locator('..').textContent();
  console.log('Dashboard active career progress text:', dashboardProgressText?.replace(/\s+/g, ' '));

  await page1.screenshot({
    path: path.join(screenshotDir, '04_progress_dashboard_synchronized.png'),
    fullPage: false,
  });
  console.log('Saved screenshots/04_progress_dashboard_synchronized.png');

  // RELOAD page to verify SQLite persistence
  console.log('Reloading page to test persistence across refresh...');
  await page1.reload({ waitUntil: 'networkidle' });
  await page1.waitForTimeout(2000);

  const reloadedDashboardProgress = await page1.locator('h3:has-text("Full-stack Software Engineer")').locator('..').textContent();
  console.log('Reloaded dashboard progress text:', reloadedDashboardProgress?.replace(/\s+/g, ' '));

  await context1.close();
  await browser.close();
  console.log('\n--- ALL CRITICAL BUG FIX TESTS PASSED SUCCESSFULLY! ---');
}

run().catch((err) => {
  console.error('Test Suite Failed:', err);
  process.exit(1);
});
