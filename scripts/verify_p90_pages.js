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

    const pdp = await check('http://localhost:3001/products/xtra-ultimate-e-shisha-head-pod-in-uae');
    console.log('GET /products/xtra-ultimate-e-shisha-head-pod-in-uae =>', pdp.status);
    if (pdp.status !== 200) process.exit(1);

    const hasTitle = pdp.body.includes('XTRA Shisha Blow Ultimate E-Shisha Head');
    const hasFlavor = pdp.body.includes('Gum Mint') && pdp.body.includes('Battery 1Pc');
    console.log('  Contains XTRA Shisha Blow:', hasTitle);
    console.log('  Contains Gum Mint & Battery 1Pc:', hasFlavor);
    if (!hasTitle || !hasFlavor) process.exit(1);
  } catch (err) {
    console.error('Verification error:', err);
    process.exit(1);
  }
})();
