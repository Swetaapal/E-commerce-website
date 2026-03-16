const { chromium } = require('playwright');
(async () => {
    const browser = await chromium.launch();
    const page = await browser.newPage();
    await page.goto('http://localhost:8000/index.html', { waitUntil: 'networkidle' });
    await page.setViewportSize({ width: 400, height: 800 });
    
    // Check initial computed style
    let result = await page.evaluate(() => {
        const nav = document.querySelector('.navbar');
        const style = window.getComputedStyle(nav);
        return {
            position: style.position,
            right: style.right,
            width: style.width,
            display: style.display,
            maxHeight: style.maxHeight,
        };
    });
    console.log("Initial state:", result);
    
    // Click and check active state
    await page.click('.menu-toggle');
    await page.waitForTimeout(500); // Wait for transition
    
    result = await page.evaluate(() => {
        const nav = document.querySelector('.navbar');
        const style = window.getComputedStyle(nav);
        let rules = [];
        // Attempt to find matching CSS rules to trace source
        for (let sheet of document.styleSheets) {
            try {
                for (let rule of sheet.cssRules) {
                    if (rule.selectorText && rule.selectorText.includes('.navbar') && rule.style && rule.style.position === 'fixed') {
                        rules.push({ selector: rule.selectorText, cssText: rule.cssText });
                    }
                }
            } catch(e) {}
        }
        
        return {
            state: {
                position: style.position,
                right: style.right,
                width: style.width,
                display: style.display,
                maxHeight: style.maxHeight,
            },
            hijackingRules: rules
        };
    });
    console.log("Active state:", JSON.stringify(result, null, 2));
    
    await browser.close();
})();
