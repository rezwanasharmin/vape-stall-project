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
  console.log('  Contains HQD Glaze Plus 12000:', home.body.includes('HQD Glaze Plus 12000 Puffs 20mg'));
  console.log('  Contains Cloudinary URL:', home.body.includes('HQD_Glaze_Plus_12000_Puffs_20mg.webp'));

  const pdp = await fetchPage('/products/buy-hqd-glaze-plus-12000-puffs-20mg-in-dubai');
  console.log('GET /products/buy-hqd-glaze-plus-12000-puffs-20mg-in-dubai =>', pdp.status);
  console.log('  Contains Lush Ice:', pdp.body.includes('Lush Ice'));
  console.log('  Contains 10pc/1Box:', pdp.body.includes('10pc/1Box'));
  console.log('  Contains 12,000 Puffs:', pdp.body.includes('12,000 Puffs'));

  if (home.status !== 200 || pdp.status !== 200) {
    process.exit(1);
  }
})();
