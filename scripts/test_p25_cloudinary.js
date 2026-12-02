const https = require('https');

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const urls = [
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Oxva_Xlim_SQ_Pro_2_Pod_Vape_kit.webp?v=1794740338',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Oxva_Xlim_SQ_Pro_2_Pod_Vape_kit_Brown_Leather.webp?v=1794740354',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Oxva_Xlim_SQ_Pro_2_Pod_Vape_kit_Black_Leather.webp?v=1794740368',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Oxva_Xlim_SQ_Pro_2_Pod_Vape_kit_Black_Carbon.webp?v=1794740380',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Oxva_Xlim_SQ_Pro_2_Pod_Vape_kit_Frost_Marble.webp?v=1794740396'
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
