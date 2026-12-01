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
  console.log('  Contains OXVA Xlim Pro:', home.body.includes('OXVA Xlim Pro Pod System Kit 30W 1000mAh'));
  console.log('  Contains Cloudinary URL:', home.body.includes('OXVAXlimProPodSystemKit.webp'));

  const pdp = await fetchPage('/products/buy-oxva-xlim-pro-pod-system-kit-30w-1000mah-uae');
  console.log('GET /products/buy-oxva-xlim-pro-pod-system-kit-30w-1000mah-uae =>', pdp.status);
  console.log('  Contains Denim Brown:', pdp.body.includes('Denim Brown'));
  console.log('  Contains 1Pc/1Device:', pdp.body.includes('1Pc/1Device'));
  console.log('  Contains Dhs. 99.00:', pdp.body.includes('99.00'));

  if (home.status !== 200 || pdp.status !== 200) {
    process.exit(1);
  }
})();
