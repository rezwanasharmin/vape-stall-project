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

    const pdp = await check('http://localhost:3001/products/buy-nasty-salt-nicotine-e-liquid-35mg-and-50mg-uae');
    console.log('GET /products/buy-nasty-salt-nicotine-e-liquid-35mg-and-50mg-uae =>', pdp.status);
    if (pdp.status !== 200) process.exit(1);

    const hasTitle = pdp.body.includes('Nasty Salt Nicotine E-liquid 35mg');
    const hasFlavor = pdp.body.includes('Asap Grape') && pdp.body.includes('Shisha Double Apple');
    const hasNic = pdp.body.includes('35MG') && pdp.body.includes('50MG');
    console.log('  Contains Nasty Salt Nicotine:', hasTitle);
    console.log('  Contains Asap Grape & Shisha Double Apple:', hasFlavor);
    console.log('  Contains 35MG & 50MG:', hasNic);
    if (!hasTitle || !hasFlavor || !hasNic) process.exit(1);
  } catch (err) {
    console.error('Verification error:', err);
    process.exit(1);
  }
})();
