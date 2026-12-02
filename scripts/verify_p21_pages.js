const http = require('http');

function fetchPage(path) {
  return new Promise((resolve, reject) => {
    http.get(`http://localhost:3001${path}`, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve({ status: res.statusCode, body: data }));
    }).on('error', reject);
  });
}

(async () => {
  const shop = await fetchPage('/shop');
  console.log('GET /shop =>', shop.status);

  const pdp = await fetchPage('/products/kief-lion-60k-puffs-2mg-disposable-vape-dubai');
  console.log('GET /products/kief-lion-60k-puffs-2mg-disposable-vape-dubai =>', pdp.status);
  console.log('  Contains Strawberry watermelon ice:', pdp.body.includes('Strawberry watermelon ice'));
  console.log('  Contains 1Pc/1Device:', pdp.body.includes('1Pc/1Device'));
  console.log('  Contains 60,000 Puffs:', pdp.body.includes('60,000 Puffs'));
  console.log('  Contains Cloudinary URL:', pdp.body.includes('Kief_Lion_60K.webp'));

  if (shop.status !== 200 || pdp.status !== 200) {
    process.exit(1);
  }
})();
