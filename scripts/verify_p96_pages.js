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

    const pdp = await check('http://localhost:3001/products/buy-nasty-super-cool-50mg-salt-nic-uae');
    console.log('GET /products/buy-nasty-super-cool-50mg-salt-nic-uae =>', pdp.status);
    if (pdp.status !== 200) process.exit(1);

    const hasTitle = pdp.body.includes('Nasty Super Cool 50mg salt nic UAE');
    const hasFlavor = pdp.body.includes('Mango Lassi') && pdp.body.includes('Guava Ice');
    console.log('  Contains Nasty Super Cool 50mg:', hasTitle);
    console.log('  Contains Mango Lassi & Guava Ice:', hasFlavor);
    if (!hasTitle || !hasFlavor) process.exit(1);
  } catch (err) {
    console.error('Verification error:', err);
    process.exit(1);
  }
})();
