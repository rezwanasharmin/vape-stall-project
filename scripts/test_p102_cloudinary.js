const https = require('https');

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const urls = [
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VozolStar35000Puffs50mgDisposableVape.webp?v=1789484023',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Juicypeachice.webp?v=1789484023',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Watermelonice_aa6c7340-ac99-48cb-b3e8-6fa03fc36a29.webp?v=1789484023',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Bluerazzice.webp?v=1789484023',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Grapeice_85230cde-3006-4687-b91d-5d7f1aa5025c.webp?v=1789484023'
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
