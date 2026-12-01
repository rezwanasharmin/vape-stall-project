const https = require('https');

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const urls = [
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/HQDCuvieSlick6000Puffs20Mg.webp?v=1792789795',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/HQDCuvieSlick6000Puffs20MgBlackDragon.webp?v=1792789855',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/HQDCuvieSlick6000Puffs20MgBlueberryRaspberry.webp?v=1792789847',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/HQDCuvieSlick6000Puffs20MgLIMEPASSIONFRUIT.webp?v=1792789863',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/HQDCuvieSlick6000Puffs20MgLEMONCAKE.webp?v=1792789871'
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
