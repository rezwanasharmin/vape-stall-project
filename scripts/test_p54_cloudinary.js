const https = require('https');

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const urls = [
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Elf_bar_JoinOne_Ice_25000_Puffs_50mg_Pod_Kit_in_UAE.png?v=1779882461',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ELFBARJoinOneIce25000PuffsDoubleMint.png?v=1777838872',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ELFBARJoinOneIce25000PuffsMangoKing.png?v=1777838872',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ELFBARJoinOneIce25000PuffsMangoPeachWatermelon.png?v=1777838871',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Elfbarjoinoneicekit25000puffs50mgCheeseCakeflavour.png?v=1777838872',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Elfbarjoinoneicekit25000puffs50mgKiwiPassionFruitGuava.png?v=1777838871',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Elfbarjoinoneicekit25000puffs50mgWatermelonIceflavour.png?v=1777838871'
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
