const https = require('https');

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const urls = [
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Humo_Azul_24000_Puff_20mg_Disposable_Vape_in_UAE.png?v=1780209691',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/HumoAzul24000PuffsDisposableVapeBlackberryDragonfruit_2c22dadf-0d8c-4c7f-ab4c-ea965a944f4a.png?v=1777831661',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/HumoAzul24000PuffsDisposableVapeBlueRazzIce_a88d36bf-b7bb-443c-9289-ec452451a982.png?v=1777831660',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/HumoAzul24000PuffsDisposableVapeBlueberryIce_e33a769d-4034-44d9-9456-b6928b5f4b9a.png?v=1777831660',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/HumoAzul24000PuffsDisposableVapeGrapeBerriesIce_54dc24c0-9f75-4178-8262-b92b250bd65a.png?v=1777831660',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/HumoAzul24000PuffsDisposableVapeMelonIce_b5eabcc6-9d59-405f-9946-539ccfb74cb3.png?v=1777831660'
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
