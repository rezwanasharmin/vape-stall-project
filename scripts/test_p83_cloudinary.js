const https = require('https');

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const urls = [
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Pod_Salt_Onyx_Cloud_25000_Puffs_5mg_in_UAE.webp?v=1785150723',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/PodSaltOnyxCloud25000Puffs5mgDoubleApple.webp?v=1785150673',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/PodSaltOnyxCloud25000Puffs5mgFizzyLemon.webp?v=1785150673',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/PodSaltOnyxCloud25000Puffs5mgMiamiMint.webp?v=1785150673',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/PodSaltOnyxCloud25000Puffs5mgButterscotchTobacco.webp?v=1785150673'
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
