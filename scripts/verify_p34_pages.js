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

    const pdp = await check('http://localhost:3001/products/buy-al-fakher-crown-bar-e-hose-x-60000-puff-6mg-vape');
    console.log('GET /products/buy-al-fakher-crown-bar-e-hose-x-60000-puff-6mg-vape =>', pdp.status);
    if (pdp.status !== 200) process.exit(1);

    const hasTitle = pdp.body.includes('Al Fakher Crown Bar E Hose X 60000 puff 6mg vape');
    const hasFlavor = pdp.body.includes('Blue Razz Lemonade');
    const hasQty = pdp.body.includes('1Pc/1Device') && pdp.body.includes('5pc/1Box');
    console.log('  Contains Al Fakher Crown Bar E Hose X:', hasTitle);
    console.log('  Contains Blue Razz Lemonade:', hasFlavor);
    console.log('  Contains 1Pc/1Device & 5pc/1Box:', hasQty);
    if (!hasTitle || !hasFlavor || !hasQty) process.exit(1);
  } catch (err) {
    console.error('Verification error:', err);
    process.exit(1);
  }
})();
