const https = require('https');

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const urls = [
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/YUOTO_3000_Puffs_50mg_Vape_Online_in_UAE.png?v=1784233461',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/YUOTO3000PUFFSDISPOSABLE50mgBANANAICE.png?v=1784233044',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/YUOTO3000PUFFSDISPOSABLE50mgBlueRazzIce.png?v=1784233045',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/YUOTO3000PUFFSDISPOSABLE50mgBlueberryice.png?v=1784233045',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/YUOTO3000PUFFSDISPOSABLE50mgCottonCandyIce.png?v=1784233045'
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
