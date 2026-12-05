const https = require('https');

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const urls = [
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Flonq_Max_S_8000_Puffs_20mg_Disposable_Vape_in_UAE.png?v=1780209984',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Flonqmaxs8000puffs20mgBlackberryMint.png?v=1777824683',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Flonqmaxs8000puffs20mgCherryPeachLemon.png?v=1777824695',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Flonqmaxs8000puffs20mgFreshMint.png?v=1777824707',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Flonqmaxs8000puffs20mgGrapeIce.png?v=1777824731',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Flonqmaxs8000puffs20mgKiwiLime.png?v=1777824772',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Flonqmaxs8000puffs20mgMangoPeach.png?v=1777824802'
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
