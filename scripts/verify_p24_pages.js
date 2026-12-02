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

  const pdp = await fetchPage('/products/buy-relx-infinity-2-plus-device-in-dubai');
  console.log('GET /products/buy-relx-infinity-2-plus-device-in-dubai =>', pdp.status);
  console.log('  Contains Black Sapphire:', pdp.body.includes('Black Sapphire'));
  console.log('  Contains 1Pc/1Device:', pdp.body.includes('1Pc/1Device'));
  console.log('  Contains Dhs. 150.00:', pdp.body.includes('150.00'));
  console.log('  Contains Cloudinary URL:', pdp.body.includes('RELX_Infinity_2_Plus_Device.webp'));

  if (shop.status !== 200 || pdp.status !== 200) {
    process.exit(1);
  }
})();
