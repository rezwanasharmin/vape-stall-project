const https = require('https');

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const urls = [
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_PodSalt_Evolve_650mAh_battery_in_UAE.png?v=1791402728',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Pod_Salt_Evolve_650mAh_battery_with_box.png?v=1785182491',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Pod_Salt_Evolve_650mAh_battery_box.png?v=1785182527'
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
