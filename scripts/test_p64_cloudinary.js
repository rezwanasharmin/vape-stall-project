const https = require('https');

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const urls = [
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Elf_bar_Raya_D3_25000_Puffs_Disposable_Vape_50mg_in_UAE.png?v=1779547447',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/elfbarraya25000puffsAlpineMint.png?v=1777840795',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/elfbarraya25000puffsMangoPeach.png?v=1777840795',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/elfbarraya25000puffsStrawberryGrape.png?v=1777840795',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/elfbarraya25000puffsWatermelonBubbleGum.png?v=1777840795',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ElfbarRayaD325000puffsBlueberryice.png?v=1777840795'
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
