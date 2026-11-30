const fs = require('fs');

const raw = fs.readFileSync('sheet_Products_(with_variants).csv', 'utf8');
const lines = raw.split('\n');

const header = lines[0];
console.log('Header line:', header);

const matches = [];
lines.forEach((l, idx) => {
  if (l.includes('buy-relx-essential-2-device-uae')) {
    matches.push({ lineNum: idx + 1, content: l });
  }
});

console.log('Total matching lines:', matches.length);
matches.forEach(m => {
  console.log(`Line ${m.lineNum}:`, m.content.substring(0, 160));
});
