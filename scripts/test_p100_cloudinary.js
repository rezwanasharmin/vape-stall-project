const https = require('https');

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const urls = [
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/NastyBar1200PuffsDisposableVAPE_result.webp?v=1789402119',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/RASPBERRYWATERMELON_result_6c606d2a-f561-4138-8470-6eda7d40cb34.webp?v=1789402336',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Strawberryice_result_0ebd11a0-bb67-46c5-8ff5-231726e6f152.webp?v=1789402119',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Cherrypeachraspberry_result.webp?v=1789402119',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/GRAPEICE_result_d670b97f-d8f7-4a49-bad9-1c466afaaa4e.webp?v=1789402357'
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
