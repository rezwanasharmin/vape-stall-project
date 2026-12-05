const https = require('https');

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const urls = [
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/NastySaltNicotineE-liquid35Mg_50Mg_result.webp?v=1789341526',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/GreenMango_result_e227cf68-9dc4-4521-8ba4-5132d5fbd6e8.webp?v=1789341526',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/CushmanMangoBanana_result.webp?v=1789341526',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/CushmanMangoGrape_result.webp?v=1789341526',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/StrawberryKiwi_result.webp?v=1789341526'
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
