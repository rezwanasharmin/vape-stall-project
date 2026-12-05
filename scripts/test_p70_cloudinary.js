const https = require('https');

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const urls = [
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_VOZOL_SHISHA_25000_Puffs_50mg_in_UAE_nbsp.svg?v=1784288751',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Vozol_Gear_Shisha_25000_disposable_vape_Love777.jpg?v=1784288966',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Vozol_Gear_Shisha_25000_disposable_vape_MangoFreezePoster.jpg?v=1784288976',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Vozol_Gear_Shisha_25000_disposable_vape_Peach_Ice.jpg?v=1784288999',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Vozol_Gear_Shisha_25000_disposable_vape_Grape_Mint.jpg?v=1784289019',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Vozol_Gear_Shisha_25000_disposable_vape_Blueberry_ice.jpg?v=1784289033'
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
