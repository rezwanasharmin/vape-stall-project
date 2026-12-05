const https = require('https');

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const urls = [
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/JNRShishaClassic80000PuffsDisposableVape.webp?v=1789925054',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/STRAWBERRYKIWI_a3cbc8c7-0ff8-47b2-a70d-4b59de3a5fa5.webp?v=1789925054',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/WATERMELONBUBBLEGUM.webp?v=1789925054',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Watermelon.webp?v=1789925054',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/LemonMint.webp?v=1789925054'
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
