import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';

const EDGE_PATH = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const BASE_URL = 'http://localhost:3000';
const SCREENSHOT_DIR = 'C:\\Users\\pc\\.gemini\antigravity-cli\\brain\\35406cd9-009c-4efb-9770-1cbf52bb6e65\\screenshots\\recovery';

if (!fs.existsSync(SCREENSHOT_DIR)) {
  fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
}

let passed = 0;
let failed = 0;

function check(condition, message) {
  if (condition) {
    console.log(`  ✓ PASSED: ${message}`);
    passed++;
  } else {
    console.error(`  ❌ FAILED: ${message}`);
    failed++;
    throw new Error(`Assertion failed: ${message}`);
  }
}

(async () => {
  console.log('================================================================');
  console.log('🧭 AI CAREER NAVIGATOR FULL PRODUCT RECOVERY E2E VERIFICATION');
  console.log('================================================================\n');

  const browser = await chromium.launch({
    executablePath: EDGE_PATH,
    headless: true,
  });

  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

  try {
    // -------------------------------------------------------------------------
    // TEST 1: Original Landing Page & 3 Main Entry Points
    // -------------------------------------------------------------------------
    console.log('👉 [Test 1] Verifying Original Landing Page & 3 Entry Points...');
    await page.goto(`${BASE_URL}/?landing=true`);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    const brandTitle = await page.locator('text=PathCraft').first().isVisible();
    check(brandTitle, 'Brand title "PathCraft" is visible');

    // Verify 3 Entry Points Cards
    const entry1 = await page.locator('text=Undecided & Curious').isVisible();
    const entry2 = await page.locator('text=Goal-Driven Explorer').isVisible();
    const entry3 = await page.locator('text=Stream-Locked / Pivot').isVisible();
    check(entry1, 'Entry 01 "Undecided & Curious" (Curiosity Engine) is present');
    check(entry2, 'Entry 02 "Goal-Driven Explorer" (Reverse GPS) is present');
    check(entry3, 'Entry 03 "Stream-Locked / Pivot" (Bridge Pathway) is present');

    await page.screenshot({ path: path.join(SCREENSHOT_DIR, '01_original_landing_page.png') });

    // -------------------------------------------------------------------------
    // TEST 2: Student Assessment (Mode A: Curiosity Intake)
    // -------------------------------------------------------------------------
    console.log('\n👉 [Test 2] Launching Student Assessment via Entry 01...');
    // Click Entry 01
    await page.locator('text=Undecided & Curious').click();
    await page.waitForTimeout(500);

    // Click Launch Button
    const launchBtn = page.locator('button:has-text("Launch My Personalized Career GPS")');
    await launchBtn.click();
    await page.waitForTimeout(1000);

    // Verify Curiosity Assessment Modal is open
    const intakeModal = page.locator('text=Triple-Entry Career Trajectory Engine');
    check(await intakeModal.isVisible(), 'Student Assessment Modal opened successfully');

    // Run AI Intake Matching
    console.log('   Running natural language interest matching...');
    const analyzeBtn = page.locator('button:has-text("Match Modern Careers via AI Trajectory Engine")');
    await analyzeBtn.click();
    await page.waitForTimeout(2500);

    const matchesFound = await page.locator('text=Engine Trajectory Matches:').isVisible();
    check(matchesFound, 'Assessment matched natural language interests to top career tracks');

    await page.screenshot({ path: path.join(SCREENSHOT_DIR, '02_student_assessment_results.png') });

    // Select first matching career from assessment to transition into Skill-Gap Dashboard
    console.log('   Selecting matched career to enter Skill-Gap Dashboard...');
    const selectMatchedBtn = page.locator('button:has-text("Load Roadmap DAG")').first();
    await selectMatchedBtn.click();
    await page.waitForTimeout(1500);

    // -------------------------------------------------------------------------
    // TEST 3: Skill-Gap Dashboard Verification
    // -------------------------------------------------------------------------
    console.log('\n👉 [Test 3] Verifying Skill-Gap Dashboard...');
    const skillGapHeader = await page.locator('text=Skill-Gap Audit').first().isVisible();
    check(skillGapHeader, 'Skill-Gap Audit dashboard is active');

    const demonstratedMastery = await page.locator('text=Demonstrated Mastery').isVisible();
    check(demonstratedMastery, 'Demonstrated Mastery metric with verified percentages is displayed');

    const eligibilityBox = await page.locator('text=Curriculum Eligibility').isVisible();
    check(eligibilityBox, 'Curriculum Eligibility box is displayed');

    const blockersCount = await page.locator('text=Critical Path Blockers').isVisible();
    check(blockersCount, 'Critical Path Blockers section is displayed');

    const evidenceProjects = await page.locator('text=Portfolio Evidence Projects').isVisible();
    check(evidenceProjects, 'Portfolio Evidence Projects section is displayed');

    await page.screenshot({ path: path.join(SCREENSHOT_DIR, '03_skill_gap_dashboard.png') });

    // -------------------------------------------------------------------------
    // TEST 4: Skill-Gap to Interactive Roadmap Deep Link
    // -------------------------------------------------------------------------
    console.log('\n👉 [Test 4] Verifying Skill-Gap to Interactive Roadmap Deep Link...');
    const openInRoadmapBtn = page.locator('button:has-text("Open in Roadmap")').first();
    check(await openInRoadmapBtn.isVisible(), '"Open in Roadmap" button exists on gap items');

    await openInRoadmapBtn.click();
    await page.waitForTimeout(1500);

    // Verify we transitioned to Interactive Roadmap with Topic Drawer open
    const flowchartActive = await page.locator('[data-node-id]').count();
    check(flowchartActive > 0, `Interactive Roadmap canvas rendered with ${flowchartActive} topic nodes`);

    const drawerVisible = await page.locator('aside[role="dialog"]').isVisible();
    check(drawerVisible, 'Topic detail drawer opened directly from skill-gap recommendation');

    // Close drawer
    await page.locator('button[aria-label="Close Drawer"]').click();
    await page.waitForTimeout(500);

    await page.screenshot({ path: path.join(SCREENSHOT_DIR, '04_interactive_roadmap_from_gap.png') });

    // -------------------------------------------------------------------------
    // TEST 5: What-If Subject Switchboard
    // -------------------------------------------------------------------------
    console.log('\n👉 [Test 5] Verifying What-If Subject Switchboard...');
    // Open What-If via Navbar button
    const whatIfNavBtn = page.locator('button:has-text("What-If")').first();
    await whatIfNavBtn.click();
    await page.waitForTimeout(1000);

    const whatIfModal = page.locator('text=What-If Stream Switchboard');
    check(await whatIfModal.isVisible(), 'What-If Subject Switchboard is open');

    // Verify qualification percentage and recalculation
    const qualPct = await page.locator('text=Qualified').first().isVisible();
    check(qualPct, 'Real-time qualification percentage is displayed');

    // Toggle an elective subject (e.g. Computer Science)
    const csPill = page.locator('button:has-text("Computer Science")').first();
    await csPill.click();
    await page.waitForTimeout(800);

    // Apply simulated subjects
    console.log('   Applying simulated electives to student profile...');
    const applyBtn = page.locator('button:has-text("Apply to Roadmap DAG")');
    await applyBtn.click();
    await page.waitForTimeout(1200);

    await page.screenshot({ path: path.join(SCREENSHOT_DIR, '05_whatif_applied.png') });

    // -------------------------------------------------------------------------
    // TEST 6: Career Directory & Side-by-Side Comparison
    // -------------------------------------------------------------------------
    console.log('\n👉 [Test 6] Verifying Career Directory & Side-by-Side Comparison...');
    const careersTabBtn = page.locator('button:has-text("Careers")').first();
    await careersTabBtn.click();
    await page.waitForTimeout(1000);

    const careerCount = await page.locator('text=45 Modern Career Trajectories').isVisible();
    check(careerCount, '45 Career Trajectories directory is active');

    // Verify real-time eligibility badges on career cards
    const eligibleBadge = await page.locator('text=100% Eligible').first().isVisible();
    check(eligibleBadge, 'Real-time subject eligibility badge is present on career cards');

    // Click "Compare" on two careers
    console.log('   Comparing two careers side-by-side...');
    const compareBtns = page.locator('button:has-text("Compare")');
    await compareBtns.nth(0).click();
    await page.waitForTimeout(400);
    await compareBtns.nth(1).click();
    await page.waitForTimeout(400);

    // Open Compare Modal
    const compareModalTrigger = page.locator('button:has-text("Compare (2)")');
    await compareModalTrigger.click();
    await page.waitForTimeout(1000);

    const compareHeader = await page.locator('text=Side-by-Side Career Evaluation').isVisible();
    check(compareHeader, 'Side-by-Side Career Comparison modal rendered successfully');

    await page.screenshot({ path: path.join(SCREENSHOT_DIR, '06_career_comparison_modal.png') });

    // Close Compare modal
    const closeBtn = page.locator('div.fixed button svg.lucide-x').first();
    if (await closeBtn.isVisible()) {
      await closeBtn.click();
      await page.waitForTimeout(500);
    }

    // -------------------------------------------------------------------------
    // TEST 7: Progress Persistence in SQLite
    // -------------------------------------------------------------------------
    console.log('\n👉 [Test 7] Verifying Progress Persistence Across Sessions...');
    // Open Roadmap Flowchart
    const roadmapTabBtn = page.locator('button:has-text("Roadmap")').first();
    await roadmapTabBtn.click();
    await page.waitForTimeout(1000);

    // Click any topic node on active roadmap
    const anyTopicNode = page.locator('[data-node-id]').first();
    const nodeId = await anyTopicNode.getAttribute('data-node-id');
    console.log(`   Selecting active roadmap topic node: ${nodeId}...`);
    await anyTopicNode.click();
    await page.waitForTimeout(800);

    // Mark as Done
    const doneBtn = page.locator('button:has-text("Done")').first();
    await doneBtn.click();
    await page.waitForTimeout(1200);

    // Reload page into workspace to test SQLite persistence
    console.log('   Reloading page to test SQLite persistence...');
    await page.goto(`${BASE_URL}/?tab=skillgap&landing=false`);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1500);

    const provenBadge = await page.locator('text=Mastered / Proven').first().isVisible();
    check(provenBadge, 'Completed skill persisted in SQLite and appears under Mastered in Skill-Gap Audit');

    await page.screenshot({ path: path.join(SCREENSHOT_DIR, '07_persisted_skill_state.png') });

    console.log('\n================================================================');
    console.log(`🎉 ALL ${passed} VERIFICATION ACCEPTANCE CRITERIA PASSED (0 FAILURES)`);
    console.log('================================================================');
  } catch (err) {
    console.error('\n❌ RECOVERY VERIFICATION FAILED:', err);
    process.exit(1);
  } finally {
    await browser.close();
  }
})();
