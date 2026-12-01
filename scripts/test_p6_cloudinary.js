const https = require('https');

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const urls = [
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Waka_PA25000_Puffs_50mg.webp?v=1792418264',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/WakaPA25000Puffs50mgTWOAPPLE.webp?v=1792418280',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/WakaPA25000Puffs50mgCAPPUCCINO.webp?v=1792418376',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/WakaPA25000Puffs50mgTRIPLEBERRY.webp?v=1792418453',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/WakaPA25000Puffs50mgVCT.webp?v=1792418295'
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
