const fs = require('fs');
const content = fs.readFileSync('src/data/allProducts.ts', 'utf8');
const regex = /"handle":\s*"([^"]+)"/g;
let match;
let i = 0;
while ((match = regex.exec(content)) !== null) {
  if (match[1].includes('waka-blade-50000-puffs-20mg')) {
    console.log('Found Waka Blade at index:', i, match[1]);
  }
  if (i < 8) console.log('Top index', i, match[1]);
  i++;
}
console.log('Total products in allProductsList:', i);
