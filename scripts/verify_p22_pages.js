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

  const pdp = await fetchPage('/products/geek-bar-pce-40k-puffs-50-mg-vape-dubai');
  console.log('GET /products/geek-bar-pce-40k-puffs-50-mg-vape-dubai =>', pdp.status);
  console.log('  Contains Grape Ice:', pdp.body.includes('Grape Ice'));
  console.log('  Contains 10Pc/1Box:', pdp.body.includes('10Pc/1Box'));
  console.log('  Contains 40,000 Puffs:', pdp.body.includes('40,000 Puffs'));
  console.log('  Contains Cloudinary URL:', pdp.body.includes('GeekBarPCE40000PuffsDisposableVape_result.webp'));

  if (shop.status !== 200 || pdp.status !== 200) {
    process.exit(1);
  }
})();
