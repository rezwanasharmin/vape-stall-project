const https = require('https');

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const urls = [
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Relx_ACE_20000_Puffs_50mg.webp?v=1792778755',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/RelxACE20000Puffs50mgPineapplePassion.webp?v=1792779431',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/RelxACE20000Puffs50mgSTRAWBERRYBURST.webp?v=1792779443',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/RelxACE20000Puffs50mgTaroIceCream.webp?v=1792779492',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/RelxACE20000Puffs50mgFreshMint.webp?v=1792779501'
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
