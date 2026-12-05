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

    const pdp = await check('http://localhost:3001/products/buy-sultan-shisha-100k-puff-2mg-disposable-vape-in-uae');
    console.log('GET /products/buy-sultan-shisha-100k-puff-2mg-disposable-vape-in-uae =>', pdp.status);
    if (pdp.status !== 200) process.exit(1);

    const hasTitle = pdp.body.includes('Sultan Shisha 100K Puff 2mg Disposable Vape in UAE');
    const hasFlavor = pdp.body.includes('Blueberry Raspberry');
    const hasQty = pdp.body.includes('1Pc/1Device') && pdp.body.includes('5Pc/1Box');
    console.log('  Contains Sultan Shisha 100K:', hasTitle);
    console.log('  Contains Blueberry Raspberry:', hasFlavor);
    console.log('  Contains 1Pc/1Device & 5Pc/1Box:', hasQty);
    if (!hasTitle || !hasFlavor || !hasQty) process.exit(1);
  } catch (err) {
    console.error('Verification error:', err);
    process.exit(1);
  }
})();
