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

    const pdp = await check('http://localhost:3001/products/buy-elf-bar-ew9000-replacement-pod-50mg-in-uae');
    console.log('GET /products/buy-elf-bar-ew9000-replacement-pod-50mg-in-uae =>', pdp.status);
    if (pdp.status !== 200) process.exit(1);

    const hasTitle = pdp.body.includes('Elf bar EW9000 Replacement Pod 50mg in UAE');
    const hasFlavor = pdp.body.includes('Dragon Strawnana');
    const hasQty = pdp.body.includes('1Pc/1Device') && pdp.body.includes('10Pack/1Box');
    console.log('  Contains Elf bar EW9000 Replacement Pod:', hasTitle);
    console.log('  Contains Dragon Strawnana:', hasFlavor);
    console.log('  Contains 1Pc/1Device & 10Pack/1Box:', hasQty);
    if (!hasTitle || !hasFlavor || !hasQty) process.exit(1);
  } catch (err) {
    console.error('Verification error:', err);
    process.exit(1);
  }
})();
