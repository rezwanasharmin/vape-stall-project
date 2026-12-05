const https = require('https');

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const urls = [
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Elf_bar_Ice_King_Pro_40000_Puffs_50mg_Disposable_Vape_in_UAE.png?v=1779880066',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ElfBarIceKingPro40000PuffsDisposableVapeAssamTea.png?v=1777840190',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ElfBarIceKingPro40000PuffsDisposableVapeColaIce.png?v=1777840190',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ElfBarIceKingPro40000PuffsDisposableVapeKiwiPassionFruitGuava.png?v=1777840190',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ElfBarIceKingPro40000PuffsDisposableVapeRoseMojito.png?v=1777840190',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ElfBarIceKingPro40000PuffsDisposableVapeTaroIceCream.png?v=1777840190',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ElfBarIceKingPro40000PuffsDisposableVapeWatermelonIce.png?v=1777840190'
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
