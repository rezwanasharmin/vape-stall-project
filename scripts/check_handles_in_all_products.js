const fs = require('fs');
const ordered = JSON.parse(fs.readFileSync('src/data/orderedSheetHandles.json', 'utf8'));
const allContent = fs.readFileSync('src/data/allProducts.ts', 'utf8');

const missing = [];
ordered.forEach(h => {
  if (!allContent.includes(`"${h}"`)) {
    missing.push(h);
  }
});
console.log('Missing handles in allProducts.ts:', missing.length, missing);
