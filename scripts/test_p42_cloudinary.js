const https = require('https');

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const urls = [
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Al_Fakher_crown_bar_ultra_25000_puff_5mg_in_UAE.png?v=1780250548',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AlFakherUltra25000Puffs_Lemon_Mint.png?v=1780250639',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AlFakherUltra25000Puffs_Lush_Ice.png?v=1780250669',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AlFakherUltra25000PuffsMangoPineapple_191773d5-62e6-42b0-a822-83a8802b5ff9.png?v=1777816289',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AlFakherUltra25000PuffsMint_884145db-045d-4a4e-acc3-d508e5a36adf.png?v=1777816289',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AlFakherUltra25000PuffsMixedBerry_fc1aa31c-8e87-49be-8f32-c423c2cef18e.png?v=1777816289'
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
