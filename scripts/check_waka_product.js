const fs = require('fs');

const content = fs.readFileSync('src/data/allProducts.ts', 'utf8');
const regex = /"handle":\s*"buy-waka-blade-50000-puffs-20mg"[\s\S]*?"description":\s*"/;
const match = content.match(regex);
if (match) {
  console.log(match[0].substring(0, 600));
} else {
  console.log('Not found by exact regex');
}
