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

    const pdp = await check('http://localhost:3001/products/yuoto-thanos-5000-puffs-50mg-disposable-vape-in-uae');
    console.log('GET /products/yuoto-thanos-5000-puffs-50mg-disposable-vape-in-uae =>', pdp.status);
    if (pdp.status !== 200) process.exit(1);

    const hasTitle = pdp.body.includes('Yuoto Thanos 5000 Puffs 50MG Disposable Vape in UAE');
    const hasFlavor = pdp.body.includes('Antonovka Apple');
    const hasQty = pdp.body.includes('1Pc/1Device') && pdp.body.includes('10Pc/1box');
    console.log('  Contains Yuoto Thanos 5000:', hasTitle);
    console.log('  Contains Antonovka Apple:', hasFlavor);
    console.log('  Contains 1Pc/1Device & 10Pc/1box:', hasQty);
    if (!hasTitle || !hasFlavor || !hasQty) process.exit(1);
  } catch (err) {
    console.error('Verification error:', err);
    process.exit(1);
  }
})();
