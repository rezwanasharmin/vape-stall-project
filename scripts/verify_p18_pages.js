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
  console.log('  Contains Oxva Xlim Pro 3:', home.body.includes('Oxva Xlim Pro 3 Pod Kit 1500mAh in Dubai'));
  console.log('  Contains Cloudinary URL:', home.body.includes('Oxva_Xlim_Pro_3_Pod_Kit_1500mAh.webp'));

  const pdp = await fetchPage('/products/buy-oxva-xlim-pro-3-pod-kit-1500mah-in-dubai');
  console.log('GET /products/buy-oxva-xlim-pro-3-pod-kit-1500mah-in-dubai =>', pdp.status);
  console.log('  Contains Black Carbon:', pdp.body.includes('Black Carbon'));
  console.log('  Contains 1Pc/1Device:', pdp.body.includes('1Pc/1Device'));
  console.log('  Contains Dhs. 130.00:', pdp.body.includes('130.00'));

  if (home.status !== 200 || pdp.status !== 200) {
    process.exit(1);
  }
})();
