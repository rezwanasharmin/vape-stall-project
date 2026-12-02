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

    const pdp = await check('http://localhost:3001/products/al-fakher-salt-nicotine-30mg-e-liquid');
    console.log('GET /products/al-fakher-salt-nicotine-30mg-e-liquid =>', pdp.status);
    if (pdp.status !== 200) process.exit(1);

    const hasTitle = pdp.body.includes('Al Fakher 30mg Salt Nicotine E Liquid 30ml in UAE');
    const hasFlavor = pdp.body.includes('Blue Razz Lemonade');
    const hasQty = pdp.body.includes('1Pc/1Device');
    console.log('  Contains Al Fakher 30mg Salt Nicotine:', hasTitle);
    console.log('  Contains Blue Razz Lemonade:', hasFlavor);
    console.log('  Contains 1Pc/1Device:', hasQty);
    if (!hasTitle || !hasFlavor || !hasQty) process.exit(1);
  } catch (err) {
    console.error('Verification error:', err);
    process.exit(1);
  }
})();
