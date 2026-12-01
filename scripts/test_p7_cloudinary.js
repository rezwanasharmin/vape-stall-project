const https = require('https');

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const urls = [
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/WakaiceBlast50000Puffs50mg.webp?v=1792445179',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/WakaiceBlast50000Puffs50mgSTRAWBERRYBANANA.webp?v=1792445189',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/WakaiceBlast50000Puffs50mgStrawberryWatermelon.webp?v=1792445199',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/WakaiceBlast50000Puffs50mgDARKCHERRY.webp?v=1792445212',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/WakaiceBlast50000Puffs50mgMANGOPEACHWATERMELON.webp?v=1792445221'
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
