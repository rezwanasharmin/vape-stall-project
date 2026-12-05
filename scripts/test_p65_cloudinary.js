const https = require('https');

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const urls = [
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Elf_bar_JoinOne_Ice_25000_puff_50mg_replacement_pod_in_UAE.png?v=1779547202',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ELFBARJoinOneIce25000PuffsBlueberryice.png?v=1779405530',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ELFBARJoinOneIce25000PuffsColaIce.png?v=1779405530',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ELFBARJoinOneIce25000PuffsDoubleMint..png?v=1779547345',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ELFBARJoinOneIce25000PuffsMangoKing..png?v=1779547388',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ELFBARJoinOneIce25000PuffsWatermelonIce.png?v=1779405530'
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
