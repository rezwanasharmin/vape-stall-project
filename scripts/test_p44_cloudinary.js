const https = require('https');

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const urls = [
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Al_Fakher_Crown_Bar_Sound_12000_puff_6mg_vape_UAE.png?v=1780250069',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AlFakherCrownBar12000Puffs5MGBlackcurrantMint_34fffc68-6ec8-40a0-9834-e065addf330f.png?v=1777816082',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AlFakherCrownBar12000Puffs5MGBLUEOCEAN_ea3fbe07-a7a0-43f0-99c3-165a4bddd369.png?v=1777816081',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AlFakherCrownBar12000Puffs5MGBlueRazzLemonade_c0704579-a131-4e54-b15f-5ab5af49baab.png?v=1777816082',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AlFakherCrownBar12000Puffs5MGCHERRYFIESTA_f205957a-04a4-4c97-bcf1-8aa06f2962c7.png?v=1777816082',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AlFakherCrownBar12000Puffs5MGLEMONLIME_6086f355-275b-49f3-98d7-2758d4149e59.png?v=1777816082'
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
