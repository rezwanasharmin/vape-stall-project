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

    const pdp = await check('http://localhost:3001/products/buy-kief-king-35000-puffs-3mg-disposable-vape-in-uae');
    console.log('GET /products/buy-kief-king-35000-puffs-3mg-disposable-vape-in-uae =>', pdp.status);
    if (pdp.status !== 200) process.exit(1);

    const hasTitle = pdp.body.includes('Kief King 35000 Puffs 3mg Disposable Vape in UAE');
    const hasFlavor = pdp.body.includes('Dubai Pistachio');
    const hasQty = pdp.body.includes('1Pc/1Device') && pdp.body.includes('5Pc/1Box');
    console.log('  Contains Kief King 35000:', hasTitle);
    console.log('  Contains Dubai Pistachio:', hasFlavor);
    console.log('  Contains 1Pc/1Device & 5Pc/1Box:', hasQty);
    if (!hasTitle || !hasFlavor || !hasQty) process.exit(1);
  } catch (err) {
    console.error('Verification error:', err);
    process.exit(1);
  }
})();
