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
  console.log('  Contains HQD Cuvie Slick 6000 50Mg:', home.body.includes('HQD Cuvie Slick 6000 Puffs 50Mg in UAE'));
  console.log('  Contains Cloudinary URL:', home.body.includes('HQDCuvieSlick6000Puffs50Mg.webp'));

  const pdp = await fetchPage('/products/buy-hqd-cuvie-slick-6000-puffs-50mg');
  console.log('GET /products/buy-hqd-cuvie-slick-6000-puffs-50mg =>', pdp.status);
  console.log('  Contains Blueberry Lemonade:', pdp.body.includes('Blueberry Lemonade'));
  console.log('  Contains 1Pc/1Device:', pdp.body.includes('1Pc/1Device'));
  console.log('  Contains 6,000 Puffs:', pdp.body.includes('6,000 Puffs'));

  if (home.status !== 200 || pdp.status !== 200) {
    process.exit(1);
  }
})();
