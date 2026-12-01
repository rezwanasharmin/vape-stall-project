const http = require('http');

function checkUrl(url) {
  return new Promise((resolve) => {
    http.get(url, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        resolve({ status: res.statusCode, length: data.length, body: data });
      });
    }).on('error', (err) => {
      resolve({ status: 'ERROR', error: err.message });
    });
  });
}

async function waitForServer(retries = 15) {
  for (let i = 0; i < retries; i++) {
    const res = await checkUrl('http://localhost:3001/products/buy-nasty-smooth-series-20mg-salt-nicotine-uae');
    if (res.status === 200) return res;
    await new Promise(r => setTimeout(r, 2000));
  }
  return await checkUrl('http://localhost:3001/products/buy-nasty-smooth-series-20mg-salt-nicotine-uae');
}

async function verify() {
  console.log('Testing /products/buy-nasty-smooth-series-20mg-salt-nicotine-uae ...');
  const prodRes = await waitForServer();
  console.log('Status:', prodRes.status, 'Length:', prodRes.length);
  if (prodRes.body) {
    const hasTitle = prodRes.body.includes('Nasty Smooth Series 20MG Salt Nicotine E-Liquid');
    const hasPrice = prodRes.body.includes('35.00');
    const hasFlavors = prodRes.body.includes('PEACH ICE') && prodRes.body.includes('CUBANO') && prodRes.body.includes('MANGO LASSI');
    const hasImg = prodRes.body.includes('Nasty_Smooth_Series_20MG_Salt.webp');
    console.log('Contains Title:', hasTitle, '| Price 35.00:', hasPrice, '| Flavors:', hasFlavors, '| Cloudinary Hero:', hasImg);
  }

  console.log('\nTesting Homepage / ...');
  const homeRes = await checkUrl('http://localhost:3001');
  console.log('Status:', homeRes.status, 'Length:', homeRes.length);
  if (homeRes.body) {
    const hasProd1 = homeRes.body.includes('buy-waka-blade-50000-puffs-20mg');
    const hasProd2 = homeRes.body.includes('waka-sopro-20000-puffs-50mg-in-uae');
    const hasProd3 = homeRes.body.includes('buy-relx-essential-2-device-uae');
    const hasProd4 = homeRes.body.includes('buy-nasty-smooth-series-20mg-salt-nicotine-uae');
    console.log('Home contains Product #1 (Waka Blade):', hasProd1);
    console.log('Home contains Product #2 (Waka SoPro):', hasProd2);
    console.log('Home contains Product #3 (RELX Essential 2):', hasProd3);
    console.log('Home contains Product #4 (Nasty Smooth 20MG):', hasProd4);
  }
}

verify();
