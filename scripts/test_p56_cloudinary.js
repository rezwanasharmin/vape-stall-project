const https = require('https');

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const urls = [
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Vozol_Star_40000_puff_20mg_nicotine_vape_in_UAE.png?v=1779881988',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Vozolstar40000puffs50mgBlueberryIce.png?v=1777839664',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Vozolstar40000puffs50mgBlueberryWatermelon.png?v=1777839664',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Vozolstar40000puffs50mgCoolmint.png?v=1777839663',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Vozolstar40000puffs50mgMangoIce.png?v=1777839663',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Vozolstar40000puffs50mgPeachIce.png?v=1777839664',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Vozolstar40000puffs50mgStrawberryKiwi.png?v=1777839664'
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
