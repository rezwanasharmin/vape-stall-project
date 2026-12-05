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

    const pdp = await check('http://localhost:3001/products/buy-nasty-smooth-35mg-salt-nicotine-in-uae');
    console.log('GET /products/buy-nasty-smooth-35mg-salt-nicotine-in-uae =>', pdp.status);
    if (pdp.status !== 200) process.exit(1);

    const hasTitle = pdp.body.includes('Nasty Smooth 35MG Salt Nicotine in UAE');
    const hasFlavor = pdp.body.includes('Mango Lassi') && pdp.body.includes('Vanilla Custard Tobacco');
    console.log('  Contains Nasty Smooth 35MG:', hasTitle);
    console.log('  Contains Mango Lassi & Vanilla Custard Tobacco:', hasFlavor);
    if (!hasTitle || !hasFlavor) process.exit(1);
  } catch (err) {
    console.error('Verification error:', err);
    process.exit(1);
  }
})();
