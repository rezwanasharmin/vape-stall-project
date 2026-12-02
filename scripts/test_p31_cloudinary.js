const https = require('https');

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const urls = [
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Lost_Mary_MT35000_Puff_50mg_Disposable_Vape_in_UAE.png?v=1779779456',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/lostmarymt35000turboBerryBurst.png?v=1777817960',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/lostmarymt35000turboBlackGrape.png?v=1777817960',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/lostmarymt35000turboColaIce.png?v=1777817960',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/lostmarymt35000turboPeachGreenGrape.png?v=1777817961',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/lostmarymt35000turboStrawberryKiwiIce.png?v=1777817960',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/lostmarymt35000turboWatermelonBubblegum.png?v=1777817961'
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
