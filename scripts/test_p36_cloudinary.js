const https = require('https');

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const urls = [
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Ghost_Pro_3500_Puff_20mg_Disposable_Vape_in_UAE.png?v=1779780874',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VapesBarsGhostPro3500Puffs20MGBananaIce.png?v=1777823428',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VapesBarsGhostPro3500Puffs20MGCaramelTobacco.png?v=1777823428',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VapesBarsGhostPro3500Puffs20MGColaIce.png?v=1777823428',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VapesBarsGhostPro3500Puffs20MGMint.png?v=1777823428',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VapesBarsGhostPro3500Puffs20MGStrawberryKiwi.png?v=1777823428'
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
