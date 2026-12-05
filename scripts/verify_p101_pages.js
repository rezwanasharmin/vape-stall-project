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

    const pdp = await check('http://localhost:3001/products/buy-vozol-salt-prime-30ml-salt-nicotine');
    console.log('GET /products/buy-vozol-salt-prime-30ml-salt-nicotine =>', pdp.status);
    if (pdp.status !== 200) process.exit(1);

    const hasTitle = pdp.body.includes('Vozol Salt Prime 30ml Salt Nic Vape Juice 20mg');
    const hasFlavor = pdp.body.includes('Mexican Mango Ice') && pdp.body.includes('Love 777');
    console.log('  Contains Vozol Salt Prime:', hasTitle);
    console.log('  Contains Mexican Mango Ice & Love 777:', hasFlavor);
    if (!hasTitle || !hasFlavor) process.exit(1);
  } catch (err) {
    console.error('Verification error:', err);
    process.exit(1);
  }
})();
