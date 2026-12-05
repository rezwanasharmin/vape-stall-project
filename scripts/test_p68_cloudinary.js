const https = require('https');

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const urls = [
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Yuoto_Thanos_5000_Puffs_50MG_Disposable_Vape_in_UAE.png?v=1784241254',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/YuotoThanos5000Puffs50MGBananaIce.png?v=1784237652',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/YuotoThanos5000Puffs50MGBlueberryIce.png?v=1784237651',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/YuotoThanos5000Puffs50MGCoconutmelon.png?v=1784237652',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/YuotoThanos5000Puffs50MGGrapeIce.png?v=1784237656'
];

function checkUrl(u) {
  return new Promise((resolve) => {
    const clUrl = toCloudinary(u);
    https.get(clUrl, (res) => {
      resolve({ status: res.statusCode, clUrl });
      res.resume();
    }).on('error', (err) => {
      resolve({ status: 'ERR: ' + err.message, clUrl });
    });
  });
}

(async () => {
  let hasError = false;
  for (const u of urls) {
    const res = await checkUrl(u);
    console.log(res.status, res.clUrl);
    if (res.status !== 200) hasError = true;
  }
  if (hasError) process.exit(1);
})();
