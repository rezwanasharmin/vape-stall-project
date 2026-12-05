const https = require('https');

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const urls = [
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Elf_bar_EW9000_Replacement_Pod_50mg_in_UAE.png?v=1779879650',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ELFBAREW9000COMPATIBLEPODBlackberryCherryPomegranate.png?v=1777840382',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ELFBAREW9000COMPATIBLEPODCALIFORNIACHERRY.png?v=1777840382',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ELFBAREW9000COMPATIBLEPODDoubleMango.png?v=1777840382',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ELFBAREW9000COMPATIBLEPODDragonStrawnana.png?v=1777840382',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ELFBAREW9000COMPATIBLEPODGrape.png?v=1777840382',
  'https://cdn.shopify.com/s/files/1/0794/2737/1238/files/ELFBAREW9000COMPATIBLEPODTaroIceCream.png?v=1777840382'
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
