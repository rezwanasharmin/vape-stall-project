const https = require('https');

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const urls = [
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Al_Fakher_30mg_Salt_Nicotine_E_Liquid_30ml_in_UAE.png?v=1779828174',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AlFakherSaltNicotine30mgE-LiquidBlueRazzLemonade_f951e442-ba07-490c-9118-3fca053d38f9.png?v=1777816396',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AlFakherSaltNicotine30mgE-LiquidBlueberryRaspberry_fa75e7c7-ba1a-411f-b03f-bd0cba717653.png?v=1777816396',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AlFakherSaltNicotine30mgE-LiquidLemonMint_44e13a0c-4de6-43ce-b888-fc411ec57459.png?v=1777816396',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AlFakherSaltNicotine30mgE-LiquidMangoPineapple_429fcaef-78b9-44df-96d9-03b61087432c.png?v=1777816396',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AlFakherSaltNicotine30mgE-LiquidMixedBerries_f5bad97c-c670-43fb-a9c9-5b793447b3cf.png?v=1777816396'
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
