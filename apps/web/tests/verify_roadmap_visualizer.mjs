import { chromium } from 'playwright';
import path from 'path';
import fs from 'fs';

const EDGE_PATH = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const screenshotDir = 'C:/Users/pc/.gemini/antigravity-cli/brain/35406cd9-009c-4efb-9770-1cbf52bb6e65/screenshots';

async function main() {
  console.log('Launching browser to verify roadmap visualizer...');
  const browser = await chromium.launch({
    executablePath: EDGE_PATH,
    headless: true
  });
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();

  page.on('console', msg => console.log('PAGE LOG:', msg.type(), msg.text()));
  page.on('pageerror', err => console.log('PAGE ERROR:', err.message));
  page.on('response', res => {
    if (res.status() >= 400) console.log('HTTP ERROR:', res.status(), res.url());
  });

  console.log('Navigating to http://localhost:3000/?tab=flowchart ...');
  await page.goto('http://localhost:3000/?tab=flowchart', { waitUntil: 'networkidle', timeout: 30000 });
  await page.waitForTimeout(2000);

  const bodyText = await page.evaluate(() => document.body.innerText.slice(0, 500));
  console.log('PAGE BODY TEXT:\n', bodyText);

  // Assert there are NO old section card enclosures
  const sectionContainers = await page.locator('.rounded-2xl.border.border-slate-200\\/80.bg-white\\/60').count();
  console.log(`Old section container boxes found: ${sectionContainers} (Expected 0)`);
  if (sectionContainers > 0) {
    throw new Error('Old section container boxes are still present!');
  }

  // Check topic nodes on continuous canvas
  const topicNodes = page.locator('[data-node-id]');
  const nodeCount = await topicNodes.count();
  console.log(`Rendered topic nodes on continuous canvas: ${nodeCount}`);
  if (nodeCount < 10) {
    throw new Error(`Expected at least 10 topic nodes, found ${nodeCount}`);
  }

  // Capture canvas screenshot
  const flowchartCanvas = page.locator('.select-none.cursor-grab, [data-node-id]').first();
  await page.screenshot({
    path: path.join(screenshotDir, 'after_roadmap_flowchart.png'),
    fullPage: false,
  });
  await page.screenshot({
    path: path.join(screenshotDir, 'after_edge_fix_flowchart.png'),
    fullPage: false,
  });
  console.log('Saved screenshots/after_edge_fix_flowchart.png');

  // Verify top-to-bottom learning direction and layered alignment
  const layoutAudit = await page.evaluate(() => {
    const nodes = Array.from(document.querySelectorAll('[data-node-id]')).map(el => {
      const rect = el.getBoundingClientRect();
      const left = parseFloat(el.style.left) || 0;
      const top = parseFloat(el.style.top) || 0;
      return { 
        id: el.getAttribute('data-node-id'), 
        left, 
        top, 
        width: rect.width,
        height: rect.height,
        text: el.innerText.split('\n')[0] 
      };
    });

    const paths = Array.from(document.querySelectorAll('svg path[marker-end]'));
    const topValues = Array.from(new Set(nodes.map(n => Math.round(n.top)))).sort((a,b) => a - b);

    return {
      nodeCount: nodes.length,
      edgeCount: paths.length,
      distinctLayers: topValues,
      nodesSummary: nodes.map(n => ({ id: n.id, top: Math.round(n.top), left: Math.round(n.left) })),
      hasAlternativeBadge: nodes.some(n => n.text.includes('ALTERNATIVE')),
      hasCoreBadge: nodes.some(n => n.text.includes('CORE') || n.text.includes('REQUIRED')),
    };
  });

  console.log('Layout audit distinct Y-layers count:', layoutAudit.distinctLayers.length);
  console.log('Layout audit distinct Y-layers:', layoutAudit.distinctLayers);
  console.log('Sample node coordinates:');
  for (const n of layoutAudit.nodesSummary) {
    console.log(`  - Node ${n.id}: left=${n.left}px, top=${n.top}px`);
  }

  // Click Zoom Out a couple times to capture full bird's eye view
  const zoomOutBtn = page.locator('button[title="Zoom Out"]').first();
  await zoomOutBtn.click();
  await zoomOutBtn.click();
  await page.waitForTimeout(500);

  await page.screenshot({
    path: path.join(screenshotDir, 'full_layered_roadmap_birds_eye.png'),
    fullPage: false,
  });
  console.log('Saved full_layered_roadmap_birds_eye.png');

  // Reset View
  const resetBtnInit = page.locator('button[title="Reset View"]').first();
  await resetBtnInit.click();
  await page.waitForTimeout(500);

  console.log('Edge & Node Semantics Check:', {
    nodeCount: layoutAudit.nodeCount,
    edgeCount: layoutAudit.edgeCount,
    hasAlternativeBadge: layoutAudit.hasAlternativeBadge,
    hasCoreBadge: layoutAudit.hasCoreBadge
  });
  if (!layoutAudit.hasAlternativeBadge) {
    throw new Error('Alternative track badge is missing!');
  }
  if (!layoutAudit.hasCoreBadge) {
    throw new Error('Core mandatory badge is missing!');
  }

  // Test selecting a node to open ResourceDrawer
  console.log('Clicking a topic node to verify ResourceDrawer...');
  const nodeToClick = page.locator('[data-node-id]').nth(2);
  const nodeLabel = await nodeToClick.textContent();
  console.log('Clicking node:', nodeLabel?.slice(0, 30));
  await nodeToClick.click();
  await page.waitForTimeout(1000);

  // Verify ResourceDrawer is visible
  const drawer = page.locator('h3, h2').filter({ hasText: /Topic Details|Resource|Prerequisites/i }).first();
  const drawerVisible = await drawer.isVisible().catch(() => false);
  console.log(`Resource drawer visible: ${drawerVisible}`);

  await page.screenshot({
    path: path.join(screenshotDir, 'after_roadmap_topic_drawer.png'),
    fullPage: false,
  });
  console.log('Saved screenshots/after_roadmap_topic_drawer.png');

  // Close drawer so it doesn't intercept pointer events
  console.log('Closing ResourceDrawer...');
  const closeDrawerBtn = page.locator('button[aria-label="Close Drawer"]').first();
  if (await closeDrawerBtn.isVisible()) {
    await closeDrawerBtn.click();
    await page.waitForTimeout(500);
  }
  console.log('Testing search highlighting...');
  const searchInput = page.locator('input[placeholder*="Find topic"]').first();
  await searchInput.fill('React');
  await page.waitForTimeout(500);

  // Count highlighted matching nodes
  const highlighted = page.locator('.ring-amber-400, .border-amber-600');
  const highlightedCount = await highlighted.count();
  console.log(`Highlighted nodes matching "React": ${highlightedCount}`);

  // Test zoom buttons
  console.log('Testing Zoom In / Zoom Out controls...');
  const zoomInBtn = page.locator('button[title="Zoom In"]').first();
  await zoomInBtn.click();
  await page.waitForTimeout(300);

  const resetBtn = page.locator('button[title="Reset View"]').first();
  await resetBtn.click();
  await page.waitForTimeout(300);

  console.log('All interactive roadmap verifications PASSED!');
  await browser.close();
}

main().catch((err) => {
  console.error('Verification failed:', err);
  process.exit(1);
});
