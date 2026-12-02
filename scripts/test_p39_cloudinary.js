const https = require('https');

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const urls = [
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Pod_Salt_35000_Puffs_20mg_Disposable_Vape_in_UAE.png?v=1779815936',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/PodSalt35000Puffs20MGDisposableVapeBlueRaspberry.png?v=1777816462',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/PodSalt35000Puffs20MGDisposableVapeCandy.png?v=1777816462',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/PodSalt35000Puffs20MGDisposableVapeDoubleApple.png?v=1777816462',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/PodSalt35000Puffs20MGDisposableVapeGrapeIce.png?v=1777816462',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/PodSalt35000Puffs20MGDisposableVapeMangoIce.png?v=1777816462',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/PodSalt35000Puffs20MGDisposableVapeMixedBerries.png?v=1777816462'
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
  for (const u of urls) {
    const res = await checkUrl(u);
    console.log(res.status, res.clUrl);
  }
})();
