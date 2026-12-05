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

    const pdp = await check('http://localhost:3001/products/yuoto-xxl-disposable-2500-puffs-50mg-in-dubai-uae');
    console.log('GET /products/yuoto-xxl-disposable-2500-puffs-50mg-in-dubai-uae =>', pdp.status);
    if (pdp.status !== 200) process.exit(1);

    const hasTitle = pdp.body.includes('Yuoto XXL Disposable 2500 Puffs 50MG in Dubai, UAE');
    const hasFlavor = pdp.body.includes('Banana Ice');
    const hasQty = pdp.body.includes('1Pc/1Device') && pdp.body.includes('10Pc/1box');
    console.log('  Contains Yuoto XXL 2500:', hasTitle);
    console.log('  Contains Banana Ice:', hasFlavor);
    console.log('  Contains 1Pc/1Device & 10Pc/1box:', hasQty);
    if (!hasTitle || !hasFlavor || !hasQty) process.exit(1);
  } catch (err) {
    console.error('Verification error:', err);
    process.exit(1);
  }
})();
