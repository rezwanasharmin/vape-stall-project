const https = require('https');

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const urls = [
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VozolGearHookah40000PuffDisposableVape.webp?v=1784296148',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VozolGearHookah40000Maidankiller.webp?v=1784296148',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VozolGearHookah40000Twoapple.webp?v=1784296148',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VozolGearHookah40000Watermelonmint.webp?v=1784296148',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VozolGearHookah40000Cherrycola.webp?v=1784296148',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VozolGearHookah40000Grapeice.webp?v=1784296148',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VozolGearHookah40000Love777.webp?v=1784296148'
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
