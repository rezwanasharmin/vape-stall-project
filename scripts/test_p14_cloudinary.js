const https = require('https');

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const urls = [
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VaporessoXros6MiniPodKit.webp?v=1793021145',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Vaporesso_Xros_6_Mini_Pod_Kit_Plume_Blue.webp?v=1793021159',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Vaporesso_Xros_6_Mini_Pod_Kit_Titanium_Black.webp?v=1793021183',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Vaporesso_Xros_6_Mini_Pod_Kit_Titanium_Silver.webp?v=1793021195',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Vaporesso_Xros_6_Mini_Pod_Kit_Brown.webp?v=1793021207'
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
