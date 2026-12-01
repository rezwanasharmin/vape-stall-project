const https = require('https');

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const urls = [
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VaporessoXros5PodSystemVapeinUAE_result.webp?v=1792950372',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VaporessoXros5MiniPodKitpurple_result.webp?v=1792950372',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VaporessoXros5MiniPodKitSkyBlue_result.webp?v=1792950372',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VaporessoXros5MiniPodKitBlack_result.webp?v=1792950372',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VaporessoXros5MiniPodKitFlowingGreen_result.webp?v=1792950372'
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
