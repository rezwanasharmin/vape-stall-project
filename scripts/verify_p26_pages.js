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

  const pdp = await fetchPage('/products/buy-xlim-stainless-steel-pod-in-dubai');
  console.log('GET /products/buy-xlim-stainless-steel-pod-in-dubai =>', pdp.status);
  console.log('  Contains Xlim Stainless Steel Pod:', pdp.body.includes('Xlim Stainless Steel Pod by OXVA In Dubai'));
  console.log('  Contains 1Pc/1Pack:', pdp.body.includes('1Pc/1Pack'));
  console.log('  Contains Dhs. 40.00:', pdp.body.includes('40.00'));

  if (shop.status !== 200 || pdp.status !== 200) {
    process.exit(1);
  }
})();
