const fs = require('fs');

const media = fs.readFileSync('sheet_Media_Images_Real.csv', 'utf8').split('\n');
const wakaLines = media.filter(l => l.toLowerCase().includes('waka'));

console.log('Total Waka images in sheet_Media_Images_Real.csv:', wakaLines.length);
wakaLines.forEach(l => {
  const parts = l.split('","');
  const url = parts[3];
  const title = parts[6];
  const prod = parts[7];
  console.log(`URL: ${url} | Title: ${title} | Prod: ${prod}`);
});
