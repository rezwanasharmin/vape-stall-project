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
  console.log('Testing /products/waka-sopro-20000-puffs-50mg-in-uae ...');
  const prodRes = await checkUrl('http://localhost:3001/products/waka-sopro-20000-puffs-50mg-in-uae');
  console.log('Status:', prodRes.status, 'Length:', prodRes.length);
  if (prodRes.body) {
    const hasTitle = prodRes.body.includes('Waka SoPro 20000 Puffs 50mg in UAE');
    const hasPrice = prodRes.body.includes('50.00');
    const hasFlavors = prodRes.body.includes('Strawberry Kiwi');
    console.log('Contains Title:', hasTitle, '| Price 50.00:', hasPrice, '| Flavors:', hasFlavors);
  }

  console.log('\nTesting Homepage / ...');
  const homeRes = await checkUrl('http://localhost:3001');
  console.log('Status:', homeRes.status, 'Length:', homeRes.length);
  if (homeRes.body) {
    const hasProd1 = homeRes.body.includes('buy-waka-blade-50000-puffs-20mg');
    const hasProd2 = homeRes.body.includes('waka-sopro-20000-puffs-50mg-in-uae');
    console.log('Home contains Product #1 (Waka Blade):', hasProd1);
    console.log('Home contains Product #2 (Waka SoPro):', hasProd2);
  }
}

verify();
