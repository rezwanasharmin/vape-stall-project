const https = require('https');

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const urls = [
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/FummoPower15000PuffsDisposableVapeinDubai2.webp?v=1784299002',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Fummo_Power_15000_Puffs_20mg_Fummo_Grape.webp?v=1784300286',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Fummo_Power_15000_Puffs_20mg_Fummo_Mango_passion_fruit.webp?v=1784300305',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Fummo_Power_15000_Puffs_20mg_Fummo_Mixed_berries.webp?v=1784300327',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Fummo_Power_15000_Puffs_20mg_Fummo_Double_Apple.webp?v=1784300338',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Fummo_Power_15000_Puffs_20mg_Fummo_Fresh_Mint.webp?v=1784300354'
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
