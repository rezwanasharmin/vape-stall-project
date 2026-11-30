const fs = require('fs');
const readline = require('readline');

function parseLine(text) {
  const res = [];
  let cur = '';
  let inQ = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (c === '"') {
      if (inQ && text[i+1] === '"') { cur += '"'; i++; }
      else inQ = !inQ;
    } else if (c === ',' && !inQ) {
      res.push(cur);
      cur = '';
    } else {
      cur += c;
    }
  }
  res.push(cur);
  return res;
}

async function run() {
  const fileStream = fs.createReadStream('sheet_Products_(with_variants).csv');
  const rl = readline.createInterface({ input: fileStream, crlfDelay: Infinity });

  let header = null;
  const variants = [];

  for await (const line of rl) {
    if (!header) {
      header = parseLine(line);
      continue;
    }
    if (line.includes('waka-sopro-20000-puffs-50mg-in-uae')) {
      const parsed = parseLine(line);
      variants.push({
        quantity: parsed[7], // Option 1
        flavor: parsed[8],   // Option 2
        price: parsed[11],  // Price
        sku: parsed[10]
      });
    }
  }

  console.log('--- All 20 Variants of Waka SoPro 20000 Puffs 50mg ---');
  variants.forEach((v, i) => {
    console.log(`${i+1}: Flavor: "${v.flavor}", Quantity: "${v.quantity}", Price: ${v.price}`);
  });
}
run();
