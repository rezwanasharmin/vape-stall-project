const fs = require('fs');

const mediaRaw = fs.readFileSync('sheet_Media_Images_Real.csv', 'utf8').split('\n');

console.log('--- Matching images for Essential or RELX in sheet_Media_Images_Real.csv ---');
mediaRaw.forEach((line) => {
  const l = line.toLowerCase();
  if (l.includes('essential') || (l.includes('relx') && (l.includes('device') || l.includes('orange') || l.includes('grey') || l.includes('gray')))) {
    console.log(line);
  }
});
