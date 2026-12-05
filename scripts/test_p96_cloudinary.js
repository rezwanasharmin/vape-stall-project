const https = require('https');

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const urls = [
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/NastySuperCool50MGSaltNicotineinDubai_result.webp?v=1789339485',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/PineappleIce_result_2d27bdcc-9101-4488-86d6-a29cb28c9e37.webp?v=1789339485',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/MangoPeachIce_result.webp?v=1789339485',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/LycheeIce_result.webp?v=1789339485',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/StrawberryIce_result_dd9b2eb2-25c6-4ad1-9330-3aa64c273968.webp?v=1789339485'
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
