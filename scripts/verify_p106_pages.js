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

    const pdp = await check('http://localhost:3001/products/buy-geek-bar-pce-40000-puffs-50mg-vape-uae');
    console.log('GET /products/buy-geek-bar-pce-40000-puffs-50mg-vape-uae =>', pdp.status);
    if (pdp.status !== 200) process.exit(1);

    const hasTitle = pdp.body.includes('Geek Bar PCE 40000 Puffs 50mg Disposable Vape');
    const hasFlavor = pdp.body.includes('Miami Mint') && pdp.body.includes('Passionfruit Sour Kiwi');
    console.log('  Contains Geek Bar PCE 40000:', hasTitle);
    console.log('  Contains Miami Mint & Passionfruit Sour Kiwi:', hasFlavor);
    if (!hasTitle || !hasFlavor) process.exit(1);
  } catch (err) {
    console.error('Verification error:', err);
    process.exit(1);
  }
})();
