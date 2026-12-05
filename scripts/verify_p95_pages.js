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

    const pdp = await check('http://localhost:3001/products/buy-nasty-super-cool-35mg-salt-nicotine-in-uae');
    console.log('GET /products/buy-nasty-super-cool-35mg-salt-nicotine-in-uae =>', pdp.status);
    if (pdp.status !== 200) process.exit(1);

    const hasTitle = pdp.body.includes('Nasty Super Cool 35MG Salt Nicotine in UAE');
    const hasFlavor = pdp.body.includes('Lychee Ice') && pdp.body.includes('Mango Peach Ice');
    console.log('  Contains Nasty Super Cool 35MG:', hasTitle);
    console.log('  Contains Lychee Ice & Mango Peach Ice:', hasFlavor);
    if (!hasTitle || !hasFlavor) process.exit(1);
  } catch (err) {
    console.error('Verification error:', err);
    process.exit(1);
  }
})();
