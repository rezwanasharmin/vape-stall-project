const https = require('https');

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const urls = [
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Pod_Salt_Evolve_6000_puffs_20mg_in_UA.png?v=1785166071',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/IceMint.png?v=1785165810',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Pod_Salt_Evolve_6000_puffs_20mg_in_UAE_Blueberry_Mist.png?v=1785166096',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ClassicTobacco.png?v=1785165810',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Pod_Salt_Evolve_6000_puffs_20mg_in_UAE_Coffee_Latte.png?v=1785166111'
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
