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

    const pdp = await check('http://localhost:3001/products/yuoto-3000-puffs-50mg-vape-online-in-uae');
    console.log('GET /products/yuoto-3000-puffs-50mg-vape-online-in-uae =>', pdp.status);
    if (pdp.status !== 200) process.exit(1);

    const hasTitle = pdp.body.includes('YUOTO 3000 Puffs 50mg Vape Online in UAE');
    const hasFlavor = pdp.body.includes('Banana Ice');
    const hasQty = pdp.body.includes('1Pc/1Device') && pdp.body.includes('10pc/1Box');
    console.log('  Contains YUOTO 3000 Puffs:', hasTitle);
    console.log('  Contains Banana Ice:', hasFlavor);
    console.log('  Contains 1Pc/1Device & 10pc/1Box:', hasQty);
    if (!hasTitle || !hasFlavor || !hasQty) process.exit(1);
  } catch (err) {
    console.error('Verification error:', err);
    process.exit(1);
  }
})();
