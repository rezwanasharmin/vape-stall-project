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

    const pdp = await check('http://localhost:3001/products/bounce-turbo-20k-disposable-vape-in-uae');
    console.log('GET /products/bounce-turbo-20k-disposable-vape-in-uae =>', pdp.status);
    if (pdp.status !== 200) process.exit(1);

    const hasTitle = pdp.body.includes('Bounce Turbo 20K 50mg Disposable Vape');
    const hasFlavor = pdp.body.includes('Triple Mango');
    const hasQty = pdp.body.includes('1Pc/1Device') && pdp.body.includes('10Pc/1Box');
    console.log('  Contains Bounce Turbo 20K:', hasTitle);
    console.log('  Contains Triple Mango:', hasFlavor);
    console.log('  Contains 1Pc/1Device & 10Pc/1Box:', hasQty);
    if (!hasTitle || !hasFlavor || !hasQty) process.exit(1);
  } catch (err) {
    console.error('Verification error:', err);
    process.exit(1);
  }
})();
