const fs = require('fs');
const readline = require('readline');

async function searchVariants() {
  const fileStream = fs.createReadStream('sheet_Products_(with_variants).csv');
  const rl = readline.createInterface({
    input: fileStream,
    crlfDelay: Infinity
  });

  let lineCount = 0;
  let matches = [];

  for await (const line of rl) {
    if (lineCount === 0) {
      console.log('Header line:', line.substring(0, 200));
    }
    if (line.includes('waka-sopro-20000-puffs-50mg-in-uae')) {
      matches.push(line);
    }
    lineCount++;
  }

  console.log(`Total lines: ${lineCount}, Matches: ${matches.length}`);
  matches.forEach(m => console.log(m.substring(0, 160)));
}

searchVariants();
