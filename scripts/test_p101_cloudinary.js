const https = require('https');

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const urls = [
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VozolSaltPrimeSaltNicVapeJuice_result.webp?v=1789422391',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/MintIce_result.webp?v=1789422392',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/GrapeIce_result.webp?v=1789422391',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/BlueberryIce_result_15de3c6a-1999-4258-8d9c-afbe8d8fd4e8.webp?v=1789422391',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/WatermelonIce_result_96065c63-d88e-4ab8-9c3d-ac4032888a64.webp?v=1789422391'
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
