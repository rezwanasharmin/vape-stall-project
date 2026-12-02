const https = require('https');

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const urls = [
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/RELX_Infinity_2_Plus_Device.webp?v=1794679560',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/RELX_Infinity_2_Plus_Device_Pearl_Glitter.webp?v=1794679595',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/RELX_Infinity_2_Plus_Device_Rose_Gold.webp?v=1794679617',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/RELX_Infinity_2_Plus_Device_Dark_Asteroid.webp?v=1794679631',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/RELX_Infinity_2_Plus_Device_Oasis_Haze.webp?v=1794679642'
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
