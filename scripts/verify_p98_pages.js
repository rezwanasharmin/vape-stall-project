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

    const pdp = await check('http://localhost:3001/products/buy-nasty-juice-60ml-3mg-in-uae');
    console.log('GET /products/buy-nasty-juice-60ml-3mg-in-uae =>', pdp.status);
    if (pdp.status !== 200) process.exit(1);

    const hasTitle = pdp.body.includes('Nasty E-liquid 60ml 3MG');
    const hasFlavor = pdp.body.includes('Trap Queen') && pdp.body.includes('Slow Blow');
    console.log('  Contains Nasty E-liquid 60ml 3MG:', hasTitle);
    console.log('  Contains Trap Queen & Slow Blow:', hasFlavor);
    if (!hasTitle || !hasFlavor) process.exit(1);
  } catch (err) {
    console.error('Verification error:', err);
    process.exit(1);
  }
})();
