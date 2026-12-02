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

  const pdp = await fetchPage('/products/buy-oxva-nexlim-2-pod-kit-2000mah-40w-dubai');
  console.log('GET /products/buy-oxva-nexlim-2-pod-kit-2000mah-40w-dubai =>', pdp.status);
  console.log('  Contains OXVA NeXlim 2:', pdp.body.includes('OXVA NeXlim 2 Pod Kit 2000mAh 40W'));
  console.log('  Contains Bright Brown Leather:', pdp.body.includes('Bright Brown Leather'));
  console.log('  Contains 1Pc/1Device:', pdp.body.includes('1Pc/1Device'));

  if (shop.status !== 200 || pdp.status !== 200) {
    process.exit(1);
  }
})();
