import { chromium } from 'playwright';

const EDGE_PATH = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

(async () => {
  const browser = await chromium.launch({
    executablePath: EDGE_PATH,
    headless: true,
  });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  
  // 1. Visit landing page
  await page.goto('http://localhost:3000');
  await page.waitForTimeout(1000);
  await page.screenshot({ path: 'C:/Users/pc/.gemini/antigravity-cli/brain/35406cd9-009c-4efb-9770-1cbf52bb6e65/screenshots/before_typography_landing.png' });
  
  const landingFont = await page.evaluate(() => {
    const heading = document.querySelector('h1') || document.body;
    const body = document.body;
    return {
      headingFont: window.getComputedStyle(heading).fontFamily,
      bodyFont: window.getComputedStyle(body).fontFamily
    };
  });
  console.log('Landing Fonts:', JSON.stringify(landingFont, null, 2));

  // 2. Visit roadmap flowchart workspace
  await page.goto('http://localhost:3000/?tab=flowchart');
  await page.waitForTimeout(1500);
  await page.screenshot({ path: 'C:/Users/pc/.gemini/antigravity-cli/brain/35406cd9-009c-4efb-9770-1cbf52bb6e65/screenshots/before_typography_flowchart.png' });

  const flowchartStyles = await page.evaluate(() => {
    // Find node in flowchart
    const topicNode = document.querySelector('[data-node-id="sk-python"]') || document.querySelector('[data-node-id]');
    const topicTitle = topicNode?.querySelector('.text-xs');
    const stageHeader = document.querySelector('.stage-header') || Array.from(document.querySelectorAll('div')).find(d => d.textContent?.includes('STAGE 1: FOUNDATIONS'));
    const canvasContainer = document.querySelector('[data-roadmap-flowchart-root]') || Array.from(document.querySelectorAll('div')).find(d => d.className.includes('rounded-2xl') && d.className.includes('border-slate-200/90'));

    return {
      topicNodeFont: topicNode ? window.getComputedStyle(topicNode).fontFamily : 'not found',
      topicTitleFont: topicTitle ? window.getComputedStyle(topicTitle).fontFamily : 'not found',
      stageHeaderFont: stageHeader ? window.getComputedStyle(stageHeader).fontFamily : 'not found',
      canvasContainerFont: canvasContainer ? window.getComputedStyle(canvasContainer).fontFamily : 'not found'
    };
  });
  console.log('Before Flowchart Fonts:', JSON.stringify(flowchartStyles, null, 2));

  // 3. Visit career matrix tab
  await page.goto('http://localhost:3000/?tab=matrix');
  await page.waitForTimeout(1000);
  await page.screenshot({ path: 'C:/Users/pc/.gemini/antigravity-cli/brain/35406cd9-009c-4efb-9770-1cbf52bb6e65/screenshots/before_typography_matrix.png' });

  const matrixFont = await page.evaluate(() => {
    const btn = document.querySelector('button');
    const h2 = document.querySelector('h2');
    return {
      buttonFont: btn ? window.getComputedStyle(btn).fontFamily : 'none',
      h2Font: h2 ? window.getComputedStyle(h2).fontFamily : 'none',
    };
  });
  console.log('Before Matrix Fonts:', JSON.stringify(matrixFont, null, 2));

  await browser.close();
})();
