const fs = require('fs');
const readline = require('readline');

const rl = readline.createInterface({
  input: fs.createReadStream('sheet_Products_(with_variants).csv')
});

const tagsSet = new Set();
rl.on('line', (line) => {
  const parts = line.split(',');
  if (parts[2]) {
    const clean = parts[2].replace(/"/g, '').trim();
    if (clean) tagsSet.add(clean);
  }
});

rl.on('close', () => {
  console.log('Total unique tags:', tagsSet.size);
  console.log('Tags list:', Array.from(tagsSet).slice(0, 40));
});
