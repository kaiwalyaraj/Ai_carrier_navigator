import { chromium } from 'playwright';

const EDGE_PATH = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const screenshotDir = 'C:/Users/pc/.gemini/antigravity-cli/brain/35406cd9-009c-4efb-9770-1cbf52bb6e65/screenshots';

(async () => {
  const browser = await chromium.launch({
    executablePath: EDGE_PATH,
    headless: true,
  });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

  console.log('--- VERIFYING AFTER TYPOGRAPHY REDESIGN ---');

  // 1. Visit Landing Page
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1000);
  await page.screenshot({ path: `${screenshotDir}/after_typography_landing.png` });

  const landingTypography = await page.evaluate(() => {
    const heading = document.querySelector('h1');
    const body = document.body;
    const button = document.querySelector('button');
    return {
      bodyFont: window.getComputedStyle(body).fontFamily,
      headingFont: heading ? window.getComputedStyle(heading).fontFamily : 'not found',
      buttonFont: button ? window.getComputedStyle(button).fontFamily : 'not found',
    };
  });
  console.log('\n[1] Landing Page Typography (After):', JSON.stringify(landingTypography, null, 2));

  // 2. Visit Career Tree & Matrix
  await page.goto('http://localhost:3000/?tab=matrix', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1000);
  await page.screenshot({ path: `${screenshotDir}/after_typography_matrix.png` });

  const matrixTypography = await page.evaluate(() => {
    const heading = document.querySelector('h2');
    const streamBtn = document.querySelector('button');
    const badge = document.querySelector('span[class*="rounded"]');
    return {
      headingFont: heading ? window.getComputedStyle(heading).fontFamily : 'not found',
      buttonFont: streamBtn ? window.getComputedStyle(streamBtn).fontFamily : 'not found',
      badgeFont: badge ? window.getComputedStyle(badge).fontFamily : 'not found',
    };
  });
  console.log('\n[2] Career Matrix Typography (After):', JSON.stringify(matrixTypography, null, 2));

  // 3. Visit What-If Switchboard
  await page.goto('http://localhost:3000/?whatif=true', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1000);
  await page.screenshot({ path: `${screenshotDir}/after_typography_whatif.png` });

  const whatifTypography = await page.evaluate(() => {
    const heading = document.querySelector('h2') || document.querySelector('h3');
    const label = document.querySelector('label') || document.querySelector('span');
    return {
      headingFont: heading ? window.getComputedStyle(heading).fontFamily : 'not found',
      labelFont: label ? window.getComputedStyle(label).fontFamily : 'not found',
    };
  });
  console.log('\n[3] What-If Switchboard Typography (After):', JSON.stringify(whatifTypography, null, 2));

  // 4. Visit Learner Dashboard
  await page.goto('http://localhost:3000/?tab=dashboard', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1000);
  await page.screenshot({ path: `${screenshotDir}/after_typography_dashboard.png` });

  const dashboardTypography = await page.evaluate(() => {
    const cardTitle = document.querySelector('h3') || document.querySelector('h2');
    return {
      cardTitleFont: cardTitle ? window.getComputedStyle(cardTitle).fontFamily : 'not found',
    };
  });
  console.log('\n[4] Learner Dashboard Typography (After):', JSON.stringify(dashboardTypography, null, 2));

  // 5. Visit Interactive Roadmap Flowchart
  await page.goto('http://localhost:3000/?tab=flowchart', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1500);
  await page.screenshot({ path: `${screenshotDir}/after_typography_flowchart.png` });

  const flowchartTypography = await page.evaluate(() => {
    const container = document.querySelector('[data-flowchart-container="true"]');
    const topicNode = document.querySelector('[data-node-id="sk-python"]') || document.querySelector('[data-node-id]');
    const topicTitle = topicNode?.querySelector('.text-xs');
    const nodeBadge = topicNode?.querySelector('span');
    const stageHeader = Array.from(document.querySelectorAll('div')).find(d => d.textContent?.includes('STAGE 1: FOUNDATIONS') || d.textContent?.includes('FOUNDATIONS'));
    const legendLabel = document.querySelector('.flowchart-typography-preserve .font-mono');
    const flowchartHeading = document.querySelector('.flowchart-typography-preserve h2');

    return {
      containerFont: container ? window.getComputedStyle(container).fontFamily : 'not found',
      topicNodeFont: topicNode ? window.getComputedStyle(topicNode).fontFamily : 'not found',
      topicTitleFont: topicTitle ? window.getComputedStyle(topicTitle).fontFamily : 'not found',
      nodeBadgeFont: nodeBadge ? window.getComputedStyle(nodeBadge).fontFamily : 'not found',
      stageHeaderFont: stageHeader ? window.getComputedStyle(stageHeader).fontFamily : 'not found',
      legendLabelFont: legendLabel ? window.getComputedStyle(legendLabel).fontFamily : 'not found',
      flowchartHeadingFont: flowchartHeading ? window.getComputedStyle(flowchartHeading).fontFamily : 'not found',
    };
  });
  console.log('\n[5] Roadmap Flowchart Typography (After - STRICTLY PRESERVED):', JSON.stringify(flowchartTypography, null, 2));

  // 6. Topic Detail Drawer
  console.log('\nOpening Topic Detail Drawer...');
  const firstNode = page.locator('[data-node-id]').first();
  await firstNode.click();
  await page.waitForTimeout(1000);
  await page.screenshot({ path: `${screenshotDir}/after_typography_drawer.png` });

  const drawerTypography = await page.evaluate(() => {
    const drawer = document.querySelector('aside');
    const drawerTitle = drawer?.querySelector('h3') || drawer?.querySelector('h2');
    const drawerButton = drawer?.querySelector('button');
    return {
      drawerFont: drawer ? window.getComputedStyle(drawer).fontFamily : 'not found',
      drawerTitleFont: drawerTitle ? window.getComputedStyle(drawerTitle).fontFamily : 'not found',
      drawerButtonFont: drawerButton ? window.getComputedStyle(drawerButton).fontFamily : 'not found',
    };
  });
  console.log('\n[6] Topic Detail Drawer Typography (After):', JSON.stringify(drawerTypography, null, 2));

  await browser.close();
  console.log('\n--- VERIFICATION FINISHED SUCCESSFULLY ---');
})();
