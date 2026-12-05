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

    const pdp = await check('http://localhost:3001/products/hqd-cuvie-plus-1200-puffs-50mg-uae');
    console.log('GET /products/hqd-cuvie-plus-1200-puffs-50mg-uae =>', pdp.status);
    if (pdp.status !== 200) process.exit(1);

    const hasTitle = pdp.body.includes('HQD Cuvie Plus 1200 Puffs 50mg disposable vape');
    const hasFlavor = pdp.body.includes('Kiwi Pomegranate');
    const hasQty = pdp.body.includes('1Pc/1Device') && pdp.body.includes('6Pc/1Box');
    console.log('  Contains HQD Cuvie Plus 1200:', hasTitle);
    console.log('  Contains Kiwi Pomegranate:', hasFlavor);
    console.log('  Contains 1Pc/1Device & 6Pc/1Box:', hasQty);
    if (!hasTitle || !hasFlavor || !hasQty) process.exit(1);
  } catch (err) {
    console.error('Verification error:', err);
    process.exit(1);
  }
})();
