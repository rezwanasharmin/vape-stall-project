const https = require('https');

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const urls = [
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Sultan_Shisha_100K_Puff_2mg_Disposable_Vape_in_UAE.png?v=1779896027',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/SultanShisha100000pulls2mgBlueberryRaspberry.png?v=1777838371',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/SultanShisha100000pulls2mgDoubleApple.png?v=1777838371',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/SultanShisha100000pulls2mgGrape.png?v=1777838371',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/SultanShisha100000pulls2mgLemonMint.png?v=1777838371',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/SultanShisha100000pulls2mgPeaceIce.png?v=1777838371',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/SultanShisha100000pulls2mgWatermelon.png?v=1777838371'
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
