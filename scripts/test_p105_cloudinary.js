const https = require('https');

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const urls = [
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/MazayaCloudAURA50000PuffsDisposableVape6mg_result.webp?v=1789912207',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/BerryIce_result.webp?v=1789912207',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/GrapeMint_result.webp?v=1789912207',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Love_result.webp?v=1789912207',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/MangoIce_result_fb0f66e9-625a-4a7d-872a-fe859842c424.webp?v=1789912207'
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
