const https = require('https');

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const urls = [
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Elf_bar_Raya_D3_Pro_30000_Puffs_50mg_Disposable_Vape_in_UAE.png?v=1779554138',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ElfBar30000PuffsRayaD3ProBlueberryice.png?v=1777840692',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ElfBar30000PuffsRayaD3ProDoubleMango.png?v=1777840692',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ElfBar30000PuffsRayaD3ProLycheeJuicyPeach.png?v=1777840692',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ElfBar30000PuffsRayaD3ProPeachMangoWatermelon.png?v=1777840692',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ElfBar30000PuffsRayaD3ProStrawberryKiwiIce.png?v=1777840693'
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
