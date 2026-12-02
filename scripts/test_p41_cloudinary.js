const https = require('https');

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const urls = [
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Al_Fakher_Crown_Bar_Mega_Max_40000_Puff_6mg_Vape_in_UAE.png?v=1780250802',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AlFakherMegaMax40000BerryIce_35e528ce-d6c7-4289-9fb9-d68303ee8456.png?v=1777816361',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AlFakherMegaMax40000LemonMint_0f1cc55b-f102-4a10-a212-3f260531b80c.png?v=1777816364',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AlFakherMegaMax40000MangoPineapple_5c661925-b21d-4486-9b5a-637d0df6c381.png?v=1777816361',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AlFakherMegaMax40000Mint_821fd89f-883e-440d-88ae-2622b542c610.png?v=1777816361',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AlFakherMegaMax40000StrawberryPunch_86f61dbb-3abe-405d-9e20-fc376c7bb4eb.png?v=1777816361'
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
