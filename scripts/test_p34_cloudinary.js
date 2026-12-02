const https = require('https');

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const urls = [
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Al_Fakher_Crown_Bar_E_Hose_X_60000_puff_6mg_vape.png?v=1779780224',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AlFakherEHoseX60000PuffsCrownBarHookahBlueRazzLemonade_a146a6e3-5324-4c3a-87bf-182e813f74b9.png?v=1777820905',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AlFakherEHoseX60000PuffsCrownBarHookahCherryFieasta_00e3850e-814c-4786-95ba-c93d19bb50ff.png?v=1777820905',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AlFakherEHoseX60000PuffsCrownBarHookahGrape_5b8b3cb3-c72c-4c35-9b42-eda6aa76b486.png?v=1777820904',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AlFakherEHoseX60000PuffsCrownBarHookahMangoPineapple_59204b8a-2784-46e8-82a7-844354936a3a.png?v=1777820904',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AlFakherEHoseX60000PuffsCrownBarHookahWatermelonCherry_62ed35e9-ef6d-468c-923f-fdbb70985c25.png?v=1777820904'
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
