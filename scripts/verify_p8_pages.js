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
  console.log('  Contains Relx ACE 20000:', home.body.includes('Relx ACE 20000 Puffs 50mg disposable vape'));
  console.log('  Contains Cloudinary URL:', home.body.includes('Relx_ACE_20000_Puffs_50mg.webp'));

  const pdp = await fetchPage('/products/buy-relx-ace-20000-puffs-50mg-in-uae');
  console.log('GET /products/buy-relx-ace-20000-puffs-50mg-in-uae =>', pdp.status);
  console.log('  Contains Tangy Grape:', pdp.body.includes('Tangy Grape'));
  console.log('  Contains 10Pc/1Box:', pdp.body.includes('10Pc/1Box'));
  console.log('  Contains 20,000 Puffs:', pdp.body.includes('20,000 Puffs'));

  if (home.status !== 200 || pdp.status !== 200) {
    process.exit(1);
  }
})();
