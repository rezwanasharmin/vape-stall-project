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

    const pdp = await check('http://localhost:3001/products/buy-jnr-shisha-classic-80000-puffs-3mg');
    console.log('GET /products/buy-jnr-shisha-classic-80000-puffs-3mg =>', pdp.status);
    if (pdp.status !== 200) process.exit(1);

    const hasTitle = pdp.body.includes('JNR Shisha Classic 80000 Puffs 3Mg Disposable Vape');
    const hasFlavor = pdp.body.includes('Baghdadi') && pdp.body.includes('Lemon Mint');
    console.log('  Contains JNR Shisha Classic 80000:', hasTitle);
    console.log('  Contains Baghdadi & Lemon Mint:', hasFlavor);
    if (!hasTitle || !hasFlavor) process.exit(1);
  } catch (err) {
    console.error('Verification error:', err);
    process.exit(1);
  }
})();
