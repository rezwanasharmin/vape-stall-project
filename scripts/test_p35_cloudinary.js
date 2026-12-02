const https = require('https');

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const urls = [
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Elf_Bar_EP8000_Puffs_Disposable_Vape_20mg_in_UAE.png?v=1779780643',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ELFBarEP8000PuffsBlackRaspberry_f36f7c93-b2eb-4b14-b8bd-919816a05968.png?v=1777817881',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ELFBarEP8000PuffsCola_56db0153-6f46-4cf1-80e4-c125a12f722d.png?v=1777817879',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ELFBarEP8000PuffsDoubleMango_bfc26251-86c6-4a21-b517-1de60acbe6e8.png?v=1777817880',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ELFBarEP8000PuffsStrawberryIce_64dd4cf9-f1aa-4523-aabb-6fdc9ba8a480.png?v=1777817880',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ELFBarEP8000PuffsWatermelon_676b9f97-a083-470a-a959-75c938d18447.png?v=1777817879'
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
