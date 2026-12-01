const https = require('https');

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const urls = [
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VaporessoXros5PodSystemVapeinUAE.webp?v=1792940487',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VaporessoXros5PodSystemVapeJadeGreen.webp?v=1792940534',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VaporessoXros5PodSystemVapeOceanBlue.webp?v=1792940509',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VaporessoXros5PodSystemVapeSunsetRed.webp?v=1792940524',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VaporessoXros5PodSystemVapeMidnightBlack.webp?v=1792940545'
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
