const https = require('https');

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const urls = [
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Fummo_King_6000_Puffs_Disposable_20mg.webp?v=1784305099',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Fummo_King_6000_Puffs_Disposable_20mg_Fummo_Grape.webp?v=1784305118',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Fummo_King_6000_Puffs_Disposable_20mg_Mango_Peach.webp?v=1784305139',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Fummo_King_6000_Puffs_Disposable_20mg_Blue_berry.webp?v=1784305155',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Fummo_King_6000_Puffs_Disposable_20mg_Double_Apple.webp?v=1784305174',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Fummo_King_6000_Puffs_Disposable_20mg_Fresh_Mint.webp?v=1784305210'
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
