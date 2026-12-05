const https = require('https');

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const urls = [
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/NastyE-liquid60ml3MG_BestVapeE-juice_result.webp?v=1789394704',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Grape_amp_MixedBerries_result.webp?v=1789394704',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Watermelinice_result.webp?v=1789394704',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/StrawberryKiwi_result_77418877-5824-45f9-9ca2-e9dbafd0c255.webp?v=1789394704',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Mangoice_result.webp?v=1789394704'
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
