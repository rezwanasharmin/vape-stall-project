const https = require('https');

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const urls = [
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Elf_bar_Moon_Night_40000_Puffs_Vape_50mg_in_UAE.png?v=1779553956',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Elf_bar_Moon_Night_40000_Puffs_Vape_50mg_in_UAE_ColaIce.png?v=1779553991',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Elf_bar_Moon_Night_40000_Puffs_Vape_50mg_in_UAE_Grape_Raspberry.png?v=1779554047',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ElfBarMoonNight40000KiwiPassionfruitGuava.png?v=1777840729',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ElfBarMoonNight40000Peachice.png?v=1777840729',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ElfBarMoonNight40000StrawberryKiwiIce.png?v=1777840729'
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
