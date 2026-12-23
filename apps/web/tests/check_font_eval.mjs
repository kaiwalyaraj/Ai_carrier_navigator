import { chromium } from 'playwright';

const EDGE_PATH = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

(async () => {
  const browser = await chromium.launch({ executablePath: EDGE_PATH, headless: true });
  const page = await browser.newPage();
  
  await page.setContent('<div class="flowchart-typography-preserve"><span class="title">Hello World</span><span class="mono font-mono">123</span></div>');
  await page.addStyleTag({
    content: `
      .flowchart-typography-preserve,
      .flowchart-typography-preserve * {
        font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif !important;
      }
      .flowchart-typography-preserve .font-mono,
      .flowchart-typography-preserve [class*="font-mono"] {
        font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace !important;
      }
    `
  });

  const fonts = await page.evaluate(() => {
    return {
      titleFont: window.getComputedStyle(document.querySelector('.title')).fontFamily,
      monoFont: window.getComputedStyle(document.querySelector('.mono')).fontFamily,
    };
  });
  console.log('Result:', JSON.stringify(fonts, null, 2));

  await browser.close();
})();
