const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  
  page.on('pageerror', err => {
    console.error('PAGE ERROR:', err.message);
  });
  
  page.on('console', msg => {
    console.log('CONSOLE:', msg.text());
  });

  try {
    await page.goto('http://localhost:5173/account');
    // Wait a bit to ensure React mounts
    await new Promise(r => setTimeout(r, 2000));
  } catch(e) {
    console.error(e);
  } finally {
    await browser.close();
  }
})();
