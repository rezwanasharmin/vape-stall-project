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

    const pdp = await check('http://localhost:3001/products/buy-vozol-star-35000-puffs-50mg-vape');
    console.log('GET /products/buy-vozol-star-35000-puffs-50mg-vape =>', pdp.status);
    if (pdp.status !== 200) process.exit(1);

    const hasTitle = pdp.body.includes('Vozol Star 35000 Puffs 50mg Disposable Vape');
    const hasFlavor = pdp.body.includes('Dragon Strawnana') && pdp.body.includes('Cherry Cola');
    console.log('  Contains Vozol Star 35000:', hasTitle);
    console.log('  Contains Dragon Strawnana & Cherry Cola:', hasFlavor);
    if (!hasTitle || !hasFlavor) process.exit(1);
  } catch (err) {
    console.error('Verification error:', err);
    process.exit(1);
  }
})();
