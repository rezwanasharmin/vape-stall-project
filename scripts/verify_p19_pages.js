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
  console.log('  Contains HQD Cuvie Slick Pro 15000:', home.body.includes('HQD Cuvie Slick Pro 15000 Puffs 20mg'));
  console.log('  Contains Cloudinary URL:', home.body.includes('HQD_Cuvie_Slick_Pro_20Mg_15000_Puffs.webp'));

  const pdp = await fetchPage('/products/buy-hqd-cuvie-slick-pro-15000-puffs-20mg-in-dubai');
  console.log('GET /products/buy-hqd-cuvie-slick-pro-15000-puffs-20mg-in-dubai =>', pdp.status);
  console.log('  Contains Cherry Pomegranate:', pdp.body.includes('Cherry Pomegranate'));
  console.log('  Contains 1Pc/1Device:', pdp.body.includes('1Pc/1Device'));
  console.log('  Contains 15,000 Puffs:', pdp.body.includes('15,000 Puffs'));

  if (home.status !== 200 || pdp.status !== 200) {
    process.exit(1);
  }
})();
