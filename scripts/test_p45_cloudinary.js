const https = require('https');

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const urls = [
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Al_Fakher_Crown_Bar_Ice_Adjust_15000_Puff_6mg_Vape_UAE-67eb-40ae-bf7d-d68440da692a.png?v=1780221680',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AlFakherCrownBarIceAdjustDisposable15000PuffsBerryBlue_93f608e3-b6a7-4c97-8929-ba15db92e6a9.png?v=1777816027',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AlFakherCrownBarIceAdjustDisposable15000PuffsLushIce_20962d5b-fa2c-44aa-bafa-0f520e67943b.png?v=1777816026',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AlFakherCrownBarIceAdjustDisposable15000PuffsMangoPineapple_e0336aff-5322-42b1-81ea-69b3e8d5d72c.png?v=1777816026',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AlFakherCrownBarIceAdjustDisposable15000PuffsPeachice_0ab87395-001b-4f80-b352-2a595397ecb9.png?v=1777816026',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AlFakherCrownBarIceAdjustDisposable15000PuffsTWOAPPLE_89b5a4fb-98a4-45da-9ef9-1dc81b0219f7.png?v=1777816026'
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
