const fs = require('fs');
const readline = require('readline');

const rl = readline.createInterface({
  input: fs.createReadStream('sheet_Products_no_variants.csv')
});

let count = 0;
rl.on('line', (line) => {
  count++;
  if (count <= 25) {
    const quoteEnd = line.indexOf('","');
    const title = line.substring(1, quoteEnd > 1 ? quoteEnd : 60);
    console.log(`Product #${count - 1}: ${title}`);
  }
});
