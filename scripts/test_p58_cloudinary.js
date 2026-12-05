const https = require('https');

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const urls = [
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Elf_bar_Ice_King_30000_Puffs_Disposable_Vape_50mg_in_UAE.png?v=1779879728',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ElfBarIceKing30000PuffsBlueberryice.png?v=1777840330',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ElfBarIceKing30000PuffsColaIce.png?v=1777840331',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ElfBarIceKing30000PuffsDoubleApple.png?v=1777840331',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ElfBarIceKing30000PuffsGrapeIce.png?v=1777840331',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ElfBarIceKing30000PuffsPeachice.png?v=1777840331'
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
