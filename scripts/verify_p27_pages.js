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

  const pdp = await fetchPage('/products/buy-oxva-vprime-pod-cartridge-2pc-pack-in-dubai');
  console.log('GET /products/buy-oxva-vprime-pod-cartridge-2pc-pack-in-dubai =>', pdp.status);
  console.log('  Contains OXVA VPrime Pod Cartridge:', pdp.body.includes('OXVA VPrime Pod Cartridge 2PC Pack in Dubai'));
  console.log('  Contains 0.2Ω DTL (45-60W):', pdp.body.includes('0.2Ω DTL (45-60W)'));
  console.log('  Contains 1Pc/1Pack:', pdp.body.includes('1Pc/1Pack'));
  console.log('  Contains Dhs. 35.00:', pdp.body.includes('35.00'));

  if (shop.status !== 200 || pdp.status !== 200) {
    process.exit(1);
  }
})();
