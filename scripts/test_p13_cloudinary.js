const https = require('https');

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const urls = [
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VaporessoXros4MiniKit.webp?v=1792960594',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VaporessoXros4MiniKitIcePurple_result.webp?v=1792960579',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VaporessoXros4MiniKitSpaceGray_result.webp?v=1792960579',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VaporessoXros4MiniKitCamoYellow_result.webp?v=1792960579',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VaporessoXros4MiniKitChampagneGold_result.webp?v=1792960579'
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
