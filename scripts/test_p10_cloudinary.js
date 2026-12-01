const https = require('https');

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const urls = [
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/HQDCuvieSlick6000Puffs50Mg.webp?v=1792793261',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/HQDCuvieSlick6000Puffs50MgBlackDragon.webp?v=1792793277',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/HQDCuvieSlick6000Puffs50MgBlueberryRaspberry.webp?v=1792793286',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/HQDCuvieSlick6000Puffs50MgLIMEPASSIONFRUIT_result.webp?v=1792793223',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/HQDCuvieSlick6000Puffs50MgLEMONCAKE.webp?v=1792793295'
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
