const fs = require('fs');

const targetHandle = 'buy-nasty-bar-1200-puffs-20mg-uae';

function parseCSV(text) {
  const rows = [];
  let row = [];
  let current = '';
  let inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    const nextChar = text[i + 1];

    if (char === '"') {
      if (inQuotes && nextChar === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === ',' && !inQuotes) {
      row.push(current);
      current = '';
    } else if ((char === '\r' || char === '\n') && !inQuotes) {
      if (char === '\r' && nextChar === '\n') i++;
      row.push(current);
      rows.push(row);
      row = [];
      current = '';
    } else {
      current += char;
    }
  }
  if (current || row.length > 0) {
    row.push(current);
    rows.push(row);
  }
  return rows;
}

const noVariantsRows = parseCSV(fs.readFileSync('sheet_Products_no_variants.csv', 'utf8'));
const header = noVariantsRows[0];
const p100Row = noVariantsRows.find(r => r[12] && r[12].trim() === targetHandle);

if (!p100Row) {
  console.error('Could not find Product #100 by handle:', targetHandle);
  process.exit(1);
}

console.log('=== Product #100 from no_variants ===');
header.forEach((h, i) => {
  if (p100Row[i] && i !== 1) {
    console.log(`  ${h} [${i}]: ${p100Row[i].substring(0, 150)}`);
  }
});
console.log('  Description Length:', p100Row[1]?.length);

const variantsRows = parseCSV(fs.readFileSync('sheet_Products_(with_variants).csv', 'utf8'));
const p100Variants = variantsRows.filter(r => r[0] && r[0].trim() === targetHandle);
console.log(`\nTotal variant rows found: ${p100Variants.length}`);
p100Variants.forEach((v, idx) => {
  console.log(`  [${idx + 1}] Opt1(${v[4]})=${v[7]} | Opt2(${v[5]})=${v[8]} | Price=${v[11]}`);
});

const mediaRows = parseCSV(fs.readFileSync('sheet_Media_Images_Real.csv', 'utf8'));
const p100Media = mediaRows.filter(r =>
  r.some(cell => cell && cell.includes(targetHandle))
);
console.log(`\n=== Media rows matching handle (${p100Media.length}) ===`);
p100Media.forEach((m, idx) => {
  console.log(`  [${idx + 1}] ${m[3]} | ${m[4]}x${m[5]} | ${m[7]} | ${m[8]}`);
});

const out = {
  handle: targetHandle,
  product: {
    title: p100Row[0],
    description_html: p100Row[1],
    vendor: p100Row[3],
    tags: p100Row[2] ? p100Row[2].split(',').map(t => t.trim()).filter(Boolean) : [],
    seo_title: p100Row[14] || '',
    seo_description: p100Row[15] || '',
    rating: p100Row[18],
    reviews_count: p100Row[19],
    brand: p100Row[27],
    product_type: p100Row[28],
    nicotine: p100Row[29],
    raw_row: p100Row
  },
  variants: p100Variants.map(v => ({
    opt1Name: v[4],
    opt2Name: v[5],
    opt3Name: v[6],
    opt1Value: v[7],
    opt2Value: v[8],
    opt3Value: v[9],
    sku: v[10],
    price: v[11]
  })),
  media: p100Media.map(m => ({
    url: m[3],
    width: m[4],
    height: m[5],
    alt: m[6],
    title: m[7],
    handle: m[8]
  }))
};

fs.writeFileSync('scripts/p100_extracted_data.json', JSON.stringify(out, null, 2));
console.log('\nSaved scripts/p100_extracted_data.json');
