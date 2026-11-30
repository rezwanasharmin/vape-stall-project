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

async function verify() {
  console.log('Testing /products/buy-relx-essential-2-device-uae ...');
  const prodRes = await checkUrl('http://localhost:3001/products/buy-relx-essential-2-device-uae');
  console.log('Status:', prodRes.status, 'Length:', prodRes.length);
  if (prodRes.body) {
    const hasTitle = prodRes.body.includes('RELX Essential 2 Device');
    const hasPrice = prodRes.body.includes('135.00');
    const hasOrange = prodRes.body.includes('Orange');
    const hasGrey = prodRes.body.includes('Grey');
    console.log('Contains Title:', hasTitle, '| Price 135.00:', hasPrice, '| Orange:', hasOrange, '| Grey:', hasGrey);
  }

  console.log('\nTesting Homepage / ...');
  const homeRes = await checkUrl('http://localhost:3001');
  console.log('Status:', homeRes.status, 'Length:', homeRes.length);
  if (homeRes.body) {
    const hasProd1 = homeRes.body.includes('buy-waka-blade-50000-puffs-20mg');
    const hasProd2 = homeRes.body.includes('waka-sopro-20000-puffs-50mg-in-uae');
    const hasProd3 = homeRes.body.includes('buy-relx-essential-2-device-uae');
    console.log('Home contains Product #1 (Waka Blade):', hasProd1);
    console.log('Home contains Product #2 (Waka SoPro):', hasProd2);
    console.log('Home contains Product #3 (RELX Essential 2):', hasProd3);
  }
}

verify();
