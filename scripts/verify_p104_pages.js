const http = require('http');

function check(url) {
  return new Promise((resolve, reject) => {
    http.get(url, (res) => {
      let body = '';
      res.on('data', chunk => body += chunk);
      res.on('end', () => resolve({ status: res.statusCode, body }));
    }).on('error', reject);
  });
}

(async () => {
  try {
    const shop = await check('http://localhost:3001/shop');
    console.log('GET /shop =>', shop.status);
    if (shop.status !== 200) process.exit(1);

    const pdp = await check('http://localhost:3001/products/buy-air-bar-nano-800-puffs-20mg-disposable-vape-uae');
    console.log('GET /products/buy-air-bar-nano-800-puffs-20mg-disposable-vape-uae =>', pdp.status);
    if (pdp.status !== 200) process.exit(1);

    const hasTitle = pdp.body.includes('Air Bar Nano 800 puffs 20mg disposable vape uae');
    const hasFlavor = pdp.body.includes('Blackcurrant') && pdp.body.includes('Watermelon Bubblegum');
    const hasQty = pdp.body.includes('1Pc/1Device') && pdp.body.includes('10Pc/1Box');
    console.log('  Contains Air Bar Nano 800 puffs 20mg:', hasTitle);
    console.log('  Contains Blackcurrant & Watermelon Bubblegum:', hasFlavor);
    console.log('  Contains 1Pc/1Device & 10Pc/1Box:', hasQty);
    if (!hasTitle || !hasFlavor || !hasQty) process.exit(1);
  } catch (err) {
    console.error('Verification error:', err);
    process.exit(1);
  }
})();
