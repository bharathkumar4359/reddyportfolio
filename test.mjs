import puppeteer from 'puppeteer';

(async () => {
  try {
    console.log('Launching browser...');
    const browser = await puppeteer.launch();
    const page = await browser.newPage();
    
    page.on('console', msg => console.log('BROWSER_LOG:', msg.text()));
    page.on('pageerror', err => console.log('BROWSER_ERROR:', err.message));
    
    console.log('Navigating to http://localhost:5173...');
    await page.goto('http://localhost:5173', {waitUntil: 'networkidle0'});
    
    const html = await page.content();
    console.log('HTML Length:', html.length);
    
    await page.screenshot({path: 'screenshot.png', fullPage: true});
    console.log('Screenshot saved to screenshot.png');
    
    console.log('Closing browser...');
    await browser.close();
  } catch (err) {
    console.error('Script Error:', err);
  }
})();
