const https = require('https');

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const urls = [
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Elf_bar_EW9000_Prefilled_Pod_Kit_50mg_in_UAE.png?v=1779879409',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/EW9000PrefilledPodKitBLUERAZZ.png?v=1777840454',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/EW9000PrefilledPodKitCherryStrazz.png?v=1777840454',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/EW9000PrefilledPodKitDragonStrawnana.png?v=1777840454',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/EW9000PrefilledPodKitGRAPE.png?v=1777840454',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/EW9000PrefilledPodKitMiamiMint.png?v=1777840454',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/EW9000PrefilledPodKitWatermelon.png?v=1777840454'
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
