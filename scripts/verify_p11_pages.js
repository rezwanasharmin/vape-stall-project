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
  console.log('  Contains Vaporesso Xros 5:', home.body.includes('Vaporesso Xros 5 Pod System Vape in UAE'));
  console.log('  Contains Cloudinary URL:', home.body.includes('VaporessoXros5PodSystemVapeinUAE.webp'));

  const pdp = await fetchPage('/products/buy-vaporesso-xros-5-pod-system-vape');
  console.log('GET /products/buy-vaporesso-xros-5-pod-system-vape =>', pdp.status);
  console.log('  Contains Coral Red:', pdp.body.includes('Coral Red'));
  console.log('  Contains 1Pc/1Device:', pdp.body.includes('1Pc/1Device'));
  console.log('  Contains Dhs. 115.00:', pdp.body.includes('115.00'));

  if (home.status !== 200 || pdp.status !== 200) {
    process.exit(1);
  }
})();
