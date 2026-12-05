const https = require('https');

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const urls = [
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/FummoNovaAlphaPower50000Puffs.webp?v=1784303547',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/mangopassionfruit.webp?v=1784303547',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/strawberrykiwi.webp?v=1784303547',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/strawberrymango.webp?v=1784303547',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/watermelonice.webp?v=1784303547',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/blueberryice.webp?v=1784303547'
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
  let hasError = false;
  for (const u of urls) {
    const res = await checkUrl(u);
    console.log(res.status, res.clUrl);
    if (res.status !== 200) hasError = true;
  }
  if (hasError) process.exit(1);
})();
