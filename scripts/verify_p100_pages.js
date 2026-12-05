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

    const pdp = await check('http://localhost:3001/products/buy-nasty-bar-1200-puffs-20mg-uae');
    console.log('GET /products/buy-nasty-bar-1200-puffs-20mg-uae =>', pdp.status);
    if (pdp.status !== 200) process.exit(1);

    const hasTitle = pdp.body.includes('Nasty Bar 1200 Puffs 20mg UAE');
    const hasFlavor = pdp.body.includes('Cherry Peach Raspberry');
    console.log('  Contains Nasty Bar 1200:', hasTitle);
    console.log('  Contains Cherry Peach Raspberry:', hasFlavor);
    if (!hasTitle || !hasFlavor) process.exit(1);
  } catch (err) {
    console.error('Verification error:', err);
    process.exit(1);
  }
})();
