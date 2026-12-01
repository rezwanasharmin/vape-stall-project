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
  console.log('  Contains Vaporesso Xros 6 Mini:', home.body.includes('Vaporesso Xros 6 Mini Pod Kit UAE | Vape Stall'));
  console.log('  Contains Cloudinary URL:', home.body.includes('VaporessoXros6MiniPodKit.webp'));

  const pdp = await fetchPage('/products/buy-vaporesso-xros-6-mini-pod-kit-in-uae');
  console.log('GET /products/buy-vaporesso-xros-6-mini-pod-kit-in-uae =>', pdp.status);
  console.log('  Contains Titanium Silver:', pdp.body.includes('Titanium Silver'));
  console.log('  Contains 1Pc/1Device:', pdp.body.includes('1Pc/1Device'));
  console.log('  Contains Dhs. 99.00:', pdp.body.includes('99.00'));

  if (home.status !== 200 || pdp.status !== 200) {
    process.exit(1);
  }
})();
