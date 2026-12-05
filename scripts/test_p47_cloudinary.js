const https = require('https');

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const urls = [
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Waka_Blade_50000_puffs_50mg_Nicotine_Adjustable_vape_in_UAE.png?v=1780219467',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Wakablade50000puffs20mgBananaIce.png?v=1777824065',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Wakablade50000puffs20mgCranberryCherry.png?v=1777824081',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Wakablade50000puffs20mgDarkCherry.png?v=1777824099',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Wakablade50000puffs20mgPistachiosDelight.png?v=1777824050',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Wakablade50000puffs20mgSakuraGrape.png?v=1777824130',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Wakablade50000puffs20mgSTRAWBERRYMANGO.png?v=1777824146'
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
