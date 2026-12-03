const https = require('https');

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const urls = [
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ALFakherHypermax15k_85c15b93-eef1-4351-927a-8e291aaa0a5b.png?v=1777816199',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ALFakherHypermax15kBlueberryGrape_8a983b2c-7b08-42a7-9f82-330e15ada4b3.png?v=1777816199',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ALFakherHypermax15kBlueberryGum_790f6114-e2f2-42c9-ae26-d4863a2321c7.png?v=1777816199',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ALFakherHypermax15kCherryFiesta_aa12c073-3ccd-4a7c-bdcf-2600d3805257.png?v=1777816199',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ALFakherHypermax15kLemonMint_f8807577-0280-4f2a-b5b8-31a19a7b4867.png?v=1777816199',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ALFakherHypermax15kMangoPineapple_d1a37ba5-3016-48a1-9008-c445414a1c70.png?v=1777816199'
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
