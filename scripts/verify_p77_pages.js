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

    const pdp = await check('http://localhost:3001/products/fummo-nova-alpha-power-50k-puffs-20mg-in-uae');
    console.log('GET /products/fummo-nova-alpha-power-50k-puffs-20mg-in-uae =>', pdp.status);
    if (pdp.status !== 200) process.exit(1);

    const hasTitle = pdp.body.includes('Fummo Nova Alpha Power 50k Puffs 20mg in UAE');
    const hasFlavor = pdp.body.includes('Melon Gum');
    const hasQty = pdp.body.includes('1Pc/1Device') && pdp.body.includes('10pc/1Box');
    console.log('  Contains Fummo Nova Alpha Power 50k:', hasTitle);
    console.log('  Contains Melon Gum:', hasFlavor);
    console.log('  Contains 1Pc/1Device & 10pc/1Box:', hasQty);
    if (!hasTitle || !hasFlavor || !hasQty) process.exit(1);
  } catch (err) {
    console.error('Verification error:', err);
    process.exit(1);
  }
})();
