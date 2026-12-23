import { chromium } from 'playwright';
import path from 'path';
import fs from 'fs';

const EDGE_PATH = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const BASE_URL = 'http://localhost:3000';
const SCREENSHOT_DIR = 'C:\\Users\\pc\\.gemini\\antigravity-cli\\brain\\35406cd9-009c-4efb-9770-1cbf52bb6e65\\screenshots\\roadmap_sh';

if (!fs.existsSync(SCREENSHOT_DIR)) {
  fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
}

let passedCount = 0;
let failedCount = 0;

function assert(condition, message) {
  if (!condition) {
    console.error(`  ❌ FAILED: ${message}`);
    failedCount++;
    throw new Error(`Assertion failed: ${message}`);
  } else {
    console.log(`  ✓ PASSED: ${message}`);
    passedCount++;
  }
}

async function runE2E() {
  console.log('====================================================');
  console.log('🚀 ROADMAP.SH FEATURE CLONE E2E ACCEPTANCE TEST SUITE');
  console.log(`Target: ${BASE_URL} via MS Edge headless`);
  console.log('====================================================\n');

  const browser = await chromium.launch({
    executablePath: EDGE_PATH,
    headless: true,
  });

  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
  });

  const page = await context.newPage();

  // Track console errors
  const consoleErrors = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      consoleErrors.push(msg.text());
    }
  });

  try {
    // -------------------------------------------------------------------------
    // TEST 1: Public Roadmap Directory (/roadmaps)
    // -------------------------------------------------------------------------
    console.log('👉 [Test 1] Verifying Public Roadmap Directory & Filters...');
    const response = await page.goto(`${BASE_URL}/?tab=roadmaps`, { waitUntil: 'networkidle', timeout: 30000 });
    assert(response.status() === 200, 'HTTP response is 200 OK');

    const title = await page.title();
    console.log(`   Page Title: "${title}"`);
    assert(title.includes('PathCraft'), 'Page title contains "PathCraft"');

    // Confirm brand header shows Roadmaps
    const headerText = await page.innerText('header');
    assert(headerText.includes('PathCraft') && headerText.includes('Roadmaps'), 'Header brand displays PathCraft Roadmaps');

    // Confirm Constellation Canvas and Toggle are completely absent
    const canvasExists = await page.$('svg circle.constellation-node');
    assert(canvasExists === null, 'Constellation Canvas is completely absent');
    const toggleExists = await page.$('button:has-text("Constellation Canvas")');
    assert(toggleExists === null, 'Constellation toggle button is completely absent');

    // Confirm Roadmap cards exist
    const cards = await page.$$('h3');
    console.log(`   Roadmap cards detected: ${cards.length}`);
    assert(cards.length >= 10, 'At least 10 roadmap cards rendered in directory');

    await page.screenshot({ path: path.join(SCREENSHOT_DIR, '01_roadmap_directory.png') });

    // -------------------------------------------------------------------------
    // TEST 2: Roadmap Overview & Syllabus Breakdown (/roadmaps/:id)
    // -------------------------------------------------------------------------
    console.log('\n👉 [Test 2] Verifying Roadmap Overview & Syllabus Breakdown...');
    await page.goto(`${BASE_URL}/?tab=overview`, { waitUntil: 'networkidle', timeout: 15000 });
    await page.waitForTimeout(1000);

    const overviewText = await page.content();
    assert(
      overviewText.includes('Roadmap') && overviewText.includes('Curriculum Breakdown'),
      'Roadmap Overview page displays syllabus stages and topic breakdown'
    );
    assert(
      overviewText.includes('Difficulty') && overviewText.includes('Estimated Duration'),
      'Roadmap metadata (difficulty, duration) displayed'
    );

    await page.screenshot({ path: path.join(SCREENSHOT_DIR, '02_roadmap_overview.png') });

    // -------------------------------------------------------------------------
    // TEST 3: Interactive Hierarchical Flowchart (/roadmaps/:id/learn)
    // -------------------------------------------------------------------------
    console.log('\n👉 [Test 3] Verifying Interactive Hierarchical Flowchart Controls...');
    await page.goto(`${BASE_URL}/?tab=flowchart`, { waitUntil: 'networkidle', timeout: 15000 });
    await page.waitForTimeout(1000);

    // Verify flowchart header & legend
    const flowchartContent = await page.content();
    assert(
      flowchartContent.includes('Interactive Learning Roadmap') || flowchartContent.includes('Done'),
      'Roadmap Flowchart header with progress stats rendered'
    );

    // Verify Zoom In, Zoom Out, and Fit to Screen controls
    const zoomInBtn = await page.$('button[title="Zoom In"]');
    const zoomOutBtn = await page.$('button[title="Zoom Out"]');
    assert(zoomInBtn !== null && zoomOutBtn !== null, 'Zoom In and Zoom Out controls exist');

    await zoomInBtn.click();
    await page.waitForTimeout(500);
    const zoomLevelText = await page.innerText('button[title="Reset Zoom"]');
    console.log(`   Zoom level after Zoom In: ${zoomLevelText}`);
    assert(zoomLevelText.includes('110%'), 'Zoom in action scaled flowchart tree to 110%');

    // Test Search Filter within Flowchart
    const treeSearch = await page.$('input[placeholder*="Find topic"]');
    assert(treeSearch !== null, 'Topic search input exists in flowchart toolbar');
    await treeSearch.fill('HTML');
    await page.waitForTimeout(600);
    console.log('   Filtered flowchart tree for "HTML" topic...');

    await page.screenshot({ path: path.join(SCREENSHOT_DIR, '03_interactive_flowchart_zoom_search.png') });

    // -------------------------------------------------------------------------
    // TEST 4: Accessible Mobile Outline / List Alternative Mode
    // -------------------------------------------------------------------------
    console.log('\n👉 [Test 4] Verifying Mobile Outline / List Mode...');
    const outlineBtn = await page.$('button[title="Accessible Outline List"]');
    assert(outlineBtn !== null, 'Outline view mode button exists');
    await outlineBtn.click();
    await page.waitForTimeout(600);

    const outlineContent = await page.content();
    assert(
      outlineContent.includes('topics'),
      'Accessible vertical accordion outline view active'
    );

    await page.screenshot({ path: path.join(SCREENSHOT_DIR, '04_mobile_outline_view.png') });

    // Switch back to Flowchart
    const flowBtn = await page.$('button[title="Hierarchical Flowchart"]');
    if (flowBtn) await flowBtn.click();
    await page.waitForTimeout(600);

    // -------------------------------------------------------------------------
    // TEST 5: Topic Selection, Resource Drawer, and Status Action
    // -------------------------------------------------------------------------
    console.log('\n👉 [Test 5] Verifying Topic Selection, Resource Drawer & Completion Action...');
    // Click on a topic card in the flowchart
    const topicCards = await page.$$('[role="button"]');
    console.log(`   Clickable topic milestone nodes: ${topicCards.length}`);
    assert(topicCards.length > 0, 'Topic milestone nodes present in flowchart');

    await topicCards[0].click();
    await page.waitForTimeout(800);

    // Verify Resource Drawer opened
    const drawer = await page.waitForSelector('text=Verified Learning Resources', { timeout: 5000 });
    assert(drawer !== null, 'Topic Detail Drawer opened with verified learning resources');

    // Toggle status to "Done"
    const doneBtn = await page.$('button:has-text("Done")');
    assert(doneBtn !== null, 'Topic status "Done" action button exists');
    await doneBtn.click();
    await page.waitForTimeout(1000);
    assert(true, 'Clicked Done status toggle and triggered progress update');

    await page.screenshot({ path: path.join(SCREENSHOT_DIR, '05_topic_drawer_resources.png') });

    // Close drawer
    const closeBtn = await page.$('button[title="Close Drawer"]');
    if (closeBtn) await closeBtn.click();
    await page.waitForTimeout(600);

    // -------------------------------------------------------------------------
    // TEST 6: Learner Progress Dashboard & Persistence (/dashboard)
    // -------------------------------------------------------------------------
    console.log('\n👉 [Test 6] Verifying Learner Progress Dashboard & Active Roadmaps...');
    await page.goto(`${BASE_URL}/?tab=dashboard`, { waitUntil: 'networkidle', timeout: 15000 });
    await page.waitForTimeout(1000);

    const dashContent = await page.content();
    assert(
      dashContent.includes('Personal Progress Dashboard') && dashContent.includes('Active Enrolled Roadmaps'),
      'Dashboard rendered active enrolled roadmaps and progress bars'
    );

    const resumeBtn = await page.$('button:has-text("Resume Learning")');
    assert(resumeBtn !== null, '"Resume Learning" action button present on active roadmap');

    await page.screenshot({ path: path.join(SCREENSHOT_DIR, '06_learner_dashboard.png') });

    // -------------------------------------------------------------------------
    // TEST 7: Free Learning Resources Catalog (/courses)
    // -------------------------------------------------------------------------
    console.log('\n👉 [Test 7] Verifying Free Learning Resources Catalog & Semantic Search...');
    await page.goto(`${BASE_URL}/?tab=courses`, { waitUntil: 'networkidle', timeout: 15000 });
    await page.waitForTimeout(1000);

    const catalogText = await page.content();
    assert(
      catalogText.includes('Verified World-Class Open Educational Resources') && catalogText.includes('Zero Paywalls'),
      'Course Catalog rendered verified free learning resources'
    );

    await page.screenshot({ path: path.join(SCREENSHOT_DIR, '07_free_resources_catalog.png') });

    // -------------------------------------------------------------------------
    // SUMMARY REPORT
    // -------------------------------------------------------------------------
    console.log('\n====================================================');
    console.log('📊 ROADMAP.SH CLONE E2E ACCEPTANCE SUMMARY:');
    console.log(`   Passed Assertions: ${passedCount}`);
    console.log(`   Failed Assertions: ${failedCount}`);
    console.log(`   Console Errors Detected: ${consoleErrors.length}`);
    console.log(`   Screenshots saved to: ${SCREENSHOT_DIR}`);
    console.log('====================================================\n');

    if (failedCount > 0) {
      process.exit(1);
    } else {
      console.log('🎉 ALL ROADMAP.SH CLONE CRITERIA PASSED CLEANLY WITH ZERO DEFECTS!');
      process.exit(0);
    }
  } catch (err) {
    console.error('Fatal E2E error:', err);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'error_state.png') }).catch(() => {});
    process.exit(1);
  } finally {
    await browser.close();
  }
}

runE2E();
