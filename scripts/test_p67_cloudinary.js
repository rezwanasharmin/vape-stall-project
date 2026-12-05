const https = require('https');

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const urls = [
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Yuoto_XXL_Disposable_2500_Puffs_50MG_in_Dubai_UAE.png?v=1784236554',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/yuotoxxldisposable2500puffs50mgBananaIce.png?v=1784235941',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/yuotoxxldisposable2500puffs50mgCokeIce.png?v=1784235940',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/yuotoxxldisposable2500puffs50mgGrapeice.png?v=1784235940',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/yuotoxxldisposable2500puffs50mgLycheeIce.png?v=1784235939'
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
