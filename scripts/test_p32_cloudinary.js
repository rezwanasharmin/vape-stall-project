const https = require('https');

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const urls = [
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/TugboatT12000puffs50MG_165ed604-2387-4ae9-b194-c9a88367aaed.png?v=1777818788',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/TugboatT12000puffs50MGCottonCandy.png?v=1777818789',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/TugboatT12000puffs50MGDoubleAppleShisha.png?v=1777818788',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/TugboatT12000puffs50MGGuavaBlueRazz.png?v=1777818788',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/TugboatT12000puffs50MGMangoMelon.png?v=1777818788',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/TugboatT12000puffs50MGPurpleRain.png?v=1777818788',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/TugboatT12000puffs50MGRedEnergy.png?v=1777818788'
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
