const https = require('https');

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const urls = [
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Relx_ACE_20000_Puffs_20mg.webp?v=1794777320',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/RelxACE20000Puffs20mgPineapplePassion.webp?v=1794777331',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/RelxACE20000Puffs20mgSTRAWBERRYBURST.webp?v=1794777339',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/RelxACE20000Puffs20mgTaroIceCream.webp?v=1794777348',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/RelxACE20000Puffs20mgFreshMint.webp?v=1794777357'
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
