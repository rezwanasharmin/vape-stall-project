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

  const pdp = await fetchPage('/products/buy-oxva-xlim-sq-pro-2-pod-vape-kit-dubai');
  console.log('GET /products/buy-oxva-xlim-sq-pro-2-pod-vape-kit-dubai =>', pdp.status);
  console.log('  Contains Blue Shadow:', pdp.body.includes('Blue Shadow'));
  console.log('  Contains 1Pc/1Device:', pdp.body.includes('1Pc/1Device'));
  console.log('  Contains Dhs. 125.00:', pdp.body.includes('125.00'));
  console.log('  Contains Cloudinary URL:', pdp.body.includes('Oxva_Xlim_SQ_Pro_2_Pod_Vape_kit.webp'));

  if (shop.status !== 200 || pdp.status !== 200) {
    process.exit(1);
  }
})();
