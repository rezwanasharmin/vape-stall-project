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

  const pdp = await fetchPage('/products/buy-relx-pod-pro-pods-18mg-nicotine-in-dubai');
  console.log('GET /products/buy-relx-pod-pro-pods-18mg-nicotine-in-dubai =>', pdp.status);
  console.log('  Contains Strawberry:', pdp.body.includes('Strawberry'));
  console.log('  Contains 1Pc/1Pack:', pdp.body.includes('1Pc/1Pack'));
  console.log('  Contains 18mg:', pdp.body.includes('18mg'));
  console.log('  Contains Cloudinary URL:', pdp.body.includes('Relx_Pod_Pro_Pods_18Mg_Nicotine.webp'));

  if (shop.status !== 200 || pdp.status !== 200) {
    process.exit(1);
  }
})();
