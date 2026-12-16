
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });

  const context = await browser.newContext({
    viewport: { width: 393, height: 852 },
    deviceScaleFactor: 3,
    isMobile: true,
    hasTouch: true
  });

  const page = await context.newPage();

  const errors = [];

  page.on('console', message => {
    if (message.type() === 'error') {
      errors.push('BROWSER: ' + message.text());
    }
  });

  page.on('pageerror', error => {
    errors.push('JAVASCRIPT: ' + error.message);
  });

  try {
    console.log('\n========== FX TERMINAL iPHONE AUDIT ==========\n');

    await page.goto('http://127.0.0.1:5173/', {
      waitUntil: 'networkidle',
      timeout: 30000
    });

    console.log('TITLE:', await page.title());
    console.log('VIEWPORT: 393 x 852');

    const tabs = [
      'Quotes',
      'Chart',
      'Trade',
      'History',
      'Settings'
    ];

    for (const tab of tabs) {
      console.log(`\n========== ${tab.toUpperCase()} SCREEN ==========`);

      const matching = page.getByText(tab, { exact: true });
      const count = await matching.count();

      if (count > 0) {
        await matching.last().click();
        await page.waitForTimeout(500);
      } else {
        console.log('TAB NOT FOUND:', tab);
      }

      console.log('\nVISIBLE CONTENT:');

      console.log(
        (await page.locator('body').innerText()).slice(0, 3500)
      );

      console.log('\nVISIBLE BUTTONS:');

      const buttons = await page.locator(
        'button, [role="button"]'
      ).evaluateAll(items =>
        items
          .filter(item => {
            const rect = item.getBoundingClientRect();
            return rect.width > 0 && rect.height > 0;
          })
          .map(item => ({
            text: item.innerText.trim(),
            width: Math.round(item.getBoundingClientRect().width),
            height: Math.round(item.getBoundingClientRect().height)
          }))
      );

      console.log(JSON.stringify(buttons, null, 2));

      console.log('\nSCREEN STYLING:');

      const styles = await page.locator('body').evaluate(body => {
        const style = getComputedStyle(body);

        return {
          background: style.backgroundColor,
          font: style.fontFamily,
          fontSize: style.fontSize,
          color: style.color,
          width: body.scrollWidth,
          height: body.scrollHeight
        };
      });

      console.log(JSON.stringify(styles, null, 2));
    }

    console.log('\n========== ERRORS ==========');

    console.log(
      errors.length ? errors.join('\n') : 'NO BROWSER ERRORS DETECTED'
    );

    console.log('\n========== AUDIT COMPLETE ==========');

  } catch (error) {
    console.log('\nTEST FAILED:', error.message);
  } finally {
    await browser.close();
  }
})();
