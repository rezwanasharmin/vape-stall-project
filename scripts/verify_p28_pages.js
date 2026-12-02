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

  const pdp = await fetchPage('/products/buy-relx-ace-20000-puffs-20mg-vape-in-dubai');
  console.log('GET /products/buy-relx-ace-20000-puffs-20mg-vape-in-dubai =>', pdp.status);
  console.log('  Contains Watermelon Chill:', pdp.body.includes('Watermelon Chill'));
  console.log('  Contains 10Pc/1Box:', pdp.body.includes('10Pc/1Box'));
  console.log('  Contains 20,000 Puffs:', pdp.body.includes('20,000 Puffs'));
  console.log('  Contains Cloudinary URL:', pdp.body.includes('Relx_ACE_20000_Puffs_20mg.webp'));

  if (shop.status !== 200 || pdp.status !== 200) {
    process.exit(1);
  }
})();
