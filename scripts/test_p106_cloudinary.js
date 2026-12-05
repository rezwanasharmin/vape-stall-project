const https = require('https');

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const urls = [
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/GeekBarPCE40000PuffsDisposableVape_result.webp?v=1789919258',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/GrapeIce_result_0fd1feb6-58cd-479f-95c3-5b113ee85ed4.webp?v=1789919258',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/PassionfruitSourKiwi_result.webp?v=1789919258',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/WatermelonIce_result_3dbef0ab-5360-44a7-b2bf-28bddd3a6223.webp?v=1789919258',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/BlueRazzIce_result_350dc15f-ce78-4c6a-aabd-d5f1487b9d23.webp?v=1789919258'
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
