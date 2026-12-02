const https = require('https');

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const urls = [
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Pod_Salt_Nexus_3500_puff_20mg_Disposable_Vape_in_UAE.png?v=1779814416',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/podsaltnexus3500puffsBlackcurrantRaspberryLemonade.png?v=1777816976',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/podsaltnexus3500puffsKiwiGuavaPassion.png?v=1777816976',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/podsaltnexus3500puffsPinkCitrusLemonade.png?v=1777816976',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/podsaltnexus3500puffsSourBluRaspberry.png?v=1777816976',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/podsaltnexus3500puffsStrawberryEnergy.png?v=1777816976'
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
