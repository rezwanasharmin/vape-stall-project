const https = require('https');

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const urls = [
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Nasty_Bolt_50000_puff_50mg_Disposable_Vape_in_UAE.png?v=1781281456',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Nastybolt50000puffs50mgBlueberryIce.png?v=1777835906',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Nastybolt50000puffs50mgCherryCola.png?v=1777835906',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Nastybolt50000puffs50mgKiwiPassionfruitGuava.png?v=1777835906',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Nastybolt50000puffs50mgRaspberryWatermelonflavour.png?v=1777835906',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Nastybolt50000puffs50mgStrawberryKiwi.png?v=1777835906',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Nastybolt50000puffs50mgWatermelonIce.png?v=1777835906'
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
