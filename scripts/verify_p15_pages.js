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
  console.log('  Contains Vaporesso ECO One Pro:', home.body.includes('Vaporesso ECO One Pro Kit system'));
  console.log('  Contains Cloudinary URL:', home.body.includes('VaporessoEcoOneProKit.webp'));

  const pdp = await fetchPage('/products/vaporesso-eco-one-pro-kit-system-uae');
  console.log('GET /products/vaporesso-eco-one-pro-kit-system-uae =>', pdp.status);
  console.log('  Contains Midnight Black:', pdp.body.includes('Midnight Black'));
  console.log('  Contains 1Pc/1Device:', pdp.body.includes('1Pc/1Device'));
  console.log('  Contains Dhs. 100.00:', pdp.body.includes('100.00'));

  if (home.status !== 200 || pdp.status !== 200) {
    process.exit(1);
  }
})();
