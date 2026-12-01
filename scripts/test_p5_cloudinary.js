const https = require('https');

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const urls = [
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/WAKA_soPro_PA10000_puffs_50mg.webp?v=1792413240',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/WAKAsoProPA10000puffs50mgMangoPeach.webp?v=1792413266',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/WAKAsoProPA10000puffs50mgSakuraGrape.webp?v=1792413274',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/WAKAsoProPA10000puffs50mgCranberryGrape.webp?v=1792413289',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/WAKAsoProPA10000puffs50mgKIWIPASSIONGUAVA.webp?v=1792413254'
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
