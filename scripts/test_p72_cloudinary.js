const https = require('https');

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const urls = [
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VOZOLGEARICE_SWEET.webp?v=1784292585',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VOZOLGEARICE_SWEETBlueRazzIce.webp?v=1784292585',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VOZOLGEARICE_SWEETCherryColaflavor.webp?v=1784292585',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VOZOLGEARICE_SWEETCoconutMeltMagic.webp?v=1784292585',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VOZOLGEARICE_SWEETCranberryGrapeJuice.webp?v=1784292585',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VOZOLGEARICE_SWEETMangoIce.webp?v=1784292585'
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
