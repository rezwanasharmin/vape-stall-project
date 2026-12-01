const https = require('https');

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const urls = [
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/OXVAXlimProPodSystemKit.webp?v=1793978861',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/OXVAXlimProPodSystemKitDenimGreen.webp?v=1793978868',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/OXVAXlimProPodSystemKitGLEAMYPINK.webp?v=1793978882',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/OXVAXLIMPROPODSYSTEMKITKINGKONGPINK.webp?v=1793978891',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/OXVAXlimProPodSystemKitDARKWOOD.webp?v=1793978900'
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
