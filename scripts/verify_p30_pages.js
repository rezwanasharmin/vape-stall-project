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

  const pdp = await fetchPage('/products/xlim-stainless-steel-pod-by-oxva-vape-in-dubai');
  console.log('GET /products/xlim-stainless-steel-pod-by-oxva-vape-in-dubai =>', pdp.status);
  console.log('  Contains Xlim Stainless Steel Pod:', pdp.body.includes('Xlim Stainless Steel Pod By Oxva Vape In Dubai'));
  console.log('  Contains 0.2Ω DTL (45-60W):', pdp.body.includes('0.2Ω DTL (45-60W)'));
  console.log('  Contains 1Pc/1Pack:', pdp.body.includes('1Pc/1Pack'));

  if (shop.status !== 200 || pdp.status !== 200) {
    process.exit(1);
  }
})();
