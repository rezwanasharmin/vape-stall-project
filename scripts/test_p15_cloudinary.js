const https = require('https');

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const urls = [
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VaporessoEcoOneProKit.webp?v=1793973659',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VaporessoEcoOneProKitPlatinumSilver.webp?v=1793973688',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VaporessoEcoOneProKitSapphireBlue.webp?v=1793973704',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VaporessoEcoOneProKitMidnightBlack.webp?v=1793973715',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VaporessoEcoOneProKitMochaBrown.webp?v=1793973741'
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
