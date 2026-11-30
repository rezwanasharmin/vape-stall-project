const fs = require('fs');

const mediaRaw = fs.readFileSync('sheet_Media_Images_Real.csv', 'utf8').split('\n');

const p2Images = [];
mediaRaw.forEach((line) => {
  if (line.includes('waka-sopro-20000-puffs-50mg-in-uae')) {
    const parts = line.split('","');
    p2Images.push({
      url: parts[3],
      width: parts[4],
      height: parts[5],
      alt: parts[6]
    });
  }
});

console.log('Direct Product #2 images count:', p2Images.length);
p2Images.forEach(img => {
  console.log(`- ${img.alt}: ${img.url} (${img.width}x${img.height})`);
});

// Also check all media lines for any of the 10 flavors:
const flavors = [
  "Strawberry Kiwi",
  "Blueberry Raspberry",
  "Fresh Mint",
  "Watermelon Chill",
  "Grape Apple",
  "Sour Apple",
  "Triple Mango",
  "Dark Cherry",
  "Peach Ice",
  "Cappuccino"
];

const flavorMatches = {};
mediaRaw.forEach(line => {
  const l = line.toLowerCase();
  flavors.forEach(f => {
    const cleanF = f.toLowerCase().replace(/[^a-z0-9]/g, '');
    const cleanL = l.replace(/[^a-z0-9]/g, '');
    if (cleanL.includes(cleanF) && cleanL.includes('waka')) {
      const parts = line.split('","');
      if (parts[3] && !flavorMatches[f]) {
        flavorMatches[f] = parts[3];
      }
    }
  });
});

console.log('\nFlavor matches with Waka in media sheet:');
for (const [flv, url] of Object.entries(flavorMatches)) {
  console.log(`${flv}: ${url}`);
}
