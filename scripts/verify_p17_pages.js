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
  const home = await fetchPage('/');
  console.log('GET / =>', home.status);
  console.log('  Contains OXVA Xlim Pro 2:', home.body.includes('OXVA Xlim Pro 2 Pod Kit 1300mAh 30W in Dubai'));
  console.log('  Contains Cloudinary URL:', home.body.includes('OXVA_Xlim_Pro_2_Pod_Kit_1300mAh_30W.webp'));

  const pdp = await fetchPage('/products/buy-oxva-xlim-pro-2-pod-kit-1300mah-30w-dubai');
  console.log('GET /products/buy-oxva-xlim-pro-2-pod-kit-1300mah-30w-dubai =>', pdp.status);
  console.log('  Contains Black Carbon:', pdp.body.includes('Black Carbon'));
  console.log('  Contains 1Pc/1Device:', pdp.body.includes('1Pc/1Device'));
  console.log('  Contains Dhs. 135.00:', pdp.body.includes('135.00'));

  if (home.status !== 200 || pdp.status !== 200) {
    process.exit(1);
  }
})();
