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
  console.log('  Contains Vaporesso Xros 5 Mini:', home.body.includes('Vaporesso Xros 5 Mini Pod Kit Dubai | Vape Stall'));
  console.log('  Contains Cloudinary URL:', home.body.includes('VaporessoXros5PodSystemVapeinUAE_result.webp'));

  const pdp = await fetchPage('/products/buy-vaporesso-xros-5-mini-pod-kit-dubai');
  console.log('GET /products/buy-vaporesso-xros-5-mini-pod-kit-dubai =>', pdp.status);
  console.log('  Contains Carbon Black:', pdp.body.includes('Carbon Black'));
  console.log('  Contains 1Pc/1Device:', pdp.body.includes('1Pc/1Device'));
  console.log('  Contains Dhs. 100.00:', pdp.body.includes('100.00'));

  if (home.status !== 200 || pdp.status !== 200) {
    process.exit(1);
  }
})();
