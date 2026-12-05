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

    const pdp = await check('http://localhost:3001/products/vozol-gear-hookah-40000-puff-5mg-in-uae');
    console.log('GET /products/vozol-gear-hookah-40000-puff-5mg-in-uae =>', pdp.status);
    if (pdp.status !== 200) process.exit(1);

    const hasTitle = pdp.body.includes('Vozol Gear Hookah 40000 Puff 5mg in UAE');
    const hasFlavor = pdp.body.includes('Maidan Killer');
    const hasQty = pdp.body.includes('1Pc/1Device') && pdp.body.includes('10pc/1Box');
    console.log('  Contains Vozol Gear Hookah 40000:', hasTitle);
    console.log('  Contains Maidan Killer:', hasFlavor);
    console.log('  Contains 1Pc/1Device & 10pc/1Box:', hasQty);
    if (!hasTitle || !hasFlavor || !hasQty) process.exit(1);
  } catch (err) {
    console.error('Verification error:', err);
    process.exit(1);
  }
})();
