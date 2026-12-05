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

    const pdp = await check('http://localhost:3001/products/buy-air-bar-nano-800-puffs-0mg-disposable-vape-in-uae');
    console.log('GET /products/buy-air-bar-nano-800-puffs-0mg-disposable-vape-in-uae =>', pdp.status);
    if (pdp.status !== 200) process.exit(1);

    const hasTitle = pdp.body.includes('Air Bar Nano 800 Puffs 0mg Disposable Vape');
    const hasFlavor = pdp.body.includes('Triple Mango') && pdp.body.includes('Pink Lemonade');
    const hasQty = pdp.body.includes('1Pc/1Device') && pdp.body.includes('10Pc/1Box');
    console.log('  Contains Air Bar Nano 800 Puffs 0mg:', hasTitle);
    console.log('  Contains Triple Mango & Pink Lemonade:', hasFlavor);
    console.log('  Contains 1Pc/1Device & 10Pc/1Box:', hasQty);
    if (!hasTitle || !hasFlavor || !hasQty) process.exit(1);
  } catch (err) {
    console.error('Verification error:', err);
    process.exit(1);
  }
})();
