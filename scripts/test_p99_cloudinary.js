const https = require('https');

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const urls = [
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/NastyBar8500PuffsDisposableVape20mg_result.webp?v=1789397908',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Nasty_Bar_8500_Puffs_Disposable_Vape_20mg_in_UAE_STRAWBERRYICE.webp?v=1791039756',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Nasty_Bar_8500_Puffs_Disposable_Vape_20mg_in_UAEberry_grape_result.webp?v=1791039765',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Nasty_Bar_8500_Puffs_Disposable_Vape_20mg_in_UAE_BLUERAZZICE_result.webp?v=1791039773',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Nasty_Bar_8500_Puffs_Disposable_Vape_20mg_in_UAE_PASSIONFRUIT_result.webp?v=1791039789'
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
