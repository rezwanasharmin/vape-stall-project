const https = require('https');

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const urls = [
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Ignite_V250_25000_Puff_50mg_Disposable_Vape_in_UAE.png?v=1779896212',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/IGNITEV25025000puffs50mgAloeGrapeIce.png?v=1777836580',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/IGNITEV25025000puffs50mgIcyMint.png?v=1777836580',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/IGNITEV25025000puffs50mgPineappleKiwiDragonfruit.png?v=1777836580',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/IGNITEV25025000puffs50mgSweet_SourPomegranate.png?v=1777836580',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/IGNITEV25025000puffs50mgPeachMango.png?v=1777836580'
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
