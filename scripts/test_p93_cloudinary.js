const https = require('https');

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const urls = [
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/NastySmoothSeries35MGSaltNicotineinDubai_result.webp?v=1789233931',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Guava_result.webp?v=1789233931',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Blueberry_result.webp?v=1789233931',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/WatermelonIce_result_423e3334-bc25-4aec-9d2c-3d62cd2a0a93.webp?v=1789233930',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Peachice_result.webp?v=1789233931'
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
