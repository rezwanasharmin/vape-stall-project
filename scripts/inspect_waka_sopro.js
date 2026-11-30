const fs = require('fs');

const media = fs.readFileSync('sheet_Media_Images_Real.csv', 'utf8').split('\n');

console.log('--- Waka SoPro 20000 images in sheet_Media_Images_Real.csv ---');
media.forEach((line, idx) => {
  const l = line.toLowerCase();
  if (l.includes('wakasopro20000') || (l.includes('waka') && l.includes('sopro') && l.includes('20000')) || (l.includes('waka') && l.includes('20000'))) {
    console.log(line);
  }
});

// Also check for dark cherry, fresh mint, strawberry kiwi, etc. with result.webp
media.forEach((line) => {
  if (line.includes('1790263998')) {
    console.log('Timestamp 1790263998 match:', line);
  }
});
