const https = require('https');

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const urls = [
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Elf_bar_BC10000_Puff_Disposable_Vape_50MG_in_UAE.png?v=1780221441',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ElfBarBC10000Puffs20_50MGBlackberryCranberry_dae0f619-040f-4b24-ace6-8650c204af7a.png?v=1777816655',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ElfBarBC10000Puffs20_50MGBlueRazzIce_d623e3ed-6096-4ee6-a06b-441f72052684.png?v=1777816656',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ElfBarBC10000Puffs20_50MGLemonLime_f83ffaff-92db-40cb-8f84-53b2113bee2c.png?v=1777816656',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ElfBarBC10000Puffs20_50MGPineappleStrawberryBanana_788b570c-ce0e-450c-8bfb-d220f781d06b.png?v=1777816656',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ElfBarBC10000Puffs20_50MGStrawberryKiwiIce_e21a797b-b1b5-49da-b0d3-cfaa1a24da7e.png?v=1777816655',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ElfBarBC10000Puffs20_50MGTobacco_8a440f20-cce6-4cc0-9a8f-be8b241e3d8f.png?v=1777816656'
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
