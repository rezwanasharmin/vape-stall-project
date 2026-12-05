const https = require('https');

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const urls = [
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/NastySuperCool35MGSaltNicotineinDubai_result.webp?v=1789235266',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Blueberryice_result.webp?v=1789235266',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/PineappleIce_result.webp?v=1789235266',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/PassionFruitIce_result_85517572-a858-42a1-bc9a-e6795bb0ae1c.webp?v=1789235266',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/GuavaIce_result.webp?v=1789235266'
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
