const https = require('https');

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const urls = [
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Myle_Meta_Max_18000_Puff_50mg_Disposable_Vape_in_UAE.png?v=1779882190',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Mylemetamax18000puffs50mgFrozenMango.png?v=1777839151',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Mylemetamax18000puffs50mgIcedBlueberry.png?v=1777839151',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Mylemetamax18000puffs50mgIcedMint.png?v=1777839151',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Mylemetamax18000puffs50mgIcedSweetPeach.png?v=1777839152',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Mylemetamax18000puffs50mgIcedTropicalFruit.png?v=1777839151',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Mylemetamax18000puffs50mgIcedWatermelon.png?v=1777839151'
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
