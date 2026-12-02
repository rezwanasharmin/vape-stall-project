const https = require('https');

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const urls = [
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/KiefKing35_000PuffsDisposableVape_e2717685-86b7-4ada-8809-f7edf50dc190.png?v=1777819370',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Kiefking35000puffs3mgColaLime.png?v=1777819370',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Kiefking35000puffs3mgGrape.png?v=1777819371',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Kiefking35000puffs3mgGumMint.png?v=1777819370',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Kiefking35000puffs3mgLemonLime.png?v=1777819371',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Kiefking35000puffs3mgStrawberry.png?v=1777819371',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Kiefking35000puffs3mgWatermelon.png?v=1777819370'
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
