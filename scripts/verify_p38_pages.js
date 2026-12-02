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

    const pdp = await check('http://localhost:3001/products/buy-elf-bar-bc10000-puffs-disposable-vape-20mg-in-uae');
    console.log('GET /products/buy-elf-bar-bc10000-puffs-disposable-vape-20mg-in-uae =>', pdp.status);
    if (pdp.status !== 200) process.exit(1);

    const hasTitle = pdp.body.includes('Elf bar BC10000 Puffs Disposable Vape 20mg in UAE');
    const hasFlavor = pdp.body.includes('Blackberry Cranberry');
    const hasQty = pdp.body.includes('1Pc/1Device') && pdp.body.includes('10Pc/1Box');
    console.log('  Contains Elf bar BC10000:', hasTitle);
    console.log('  Contains Blackberry Cranberry:', hasFlavor);
    console.log('  Contains 1Pc/1Device & 10Pc/1Box:', hasQty);
    if (!hasTitle || !hasFlavor || !hasQty) process.exit(1);
  } catch (err) {
    console.error('Verification error:', err);
    process.exit(1);
  }
})();
