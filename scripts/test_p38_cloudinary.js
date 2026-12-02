const https = require('https');

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const urls = [
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Elf_bar_BC10000_Puffs_Disposable_Vape_20mg_in_UAE.png?v=1779815474',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ElfBarBC10000Puffs20_50MGBlackberryCranberry.png?v=1777816620',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ElfBarBC10000Puffs20_50MGBlueRazzIce.png?v=1777816620',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ElfBarBC10000Puffs20_50MGLemonLime.png?v=1777816620',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ElfBarBC10000Puffs20_50MGPineappleStrawberryBanana.png?v=1777816622',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ElfBarBC10000Puffs20_50MGStrawberryKiwiIce.png?v=1777816620',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ElfBarBC10000Puffs20_50MGTobacco.png?v=1777816620'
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
  for (const u of urls) {
    const res = await checkUrl(u);
    console.log(res.status, res.clUrl);
  }
})();
