const fs = require('fs');

const targetHandle = 'buy-air-bar-nano-800-puffs-0mg-disposable-vape-in-uae';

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
const p103Row = noVariantsRows.find(r => r[12] && r[12].trim() === targetHandle);

if (!p103Row) {
  console.error('Could not find Product #103 by handle:', targetHandle);
  process.exit(1);
}

console.log('=== Product #103 from no_variants ===');
header.forEach((h, i) => {
  if (p103Row[i] && i !== 1) {
    console.log(`  ${h} [${i}]: ${p103Row[i].substring(0, 150)}`);
  }
});
console.log('  Description Length:', p103Row[1]?.length);

const variantsRows = parseCSV(fs.readFileSync('sheet_Products_(with_variants).csv', 'utf8'));
const p103Variants = variantsRows.filter(r => r[0] && r[0].trim() === targetHandle);
console.log(`\nTotal variant rows found: ${p103Variants.length}`);
p103Variants.forEach((v, idx) => {
  console.log(`  [${idx + 1}] Opt1(${v[4]})=${v[7]} | Opt2(${v[5]})=${v[8]} | Price=${v[11]}`);
});

const mediaRows = parseCSV(fs.readFileSync('sheet_Media_Images_Real.csv', 'utf8'));
const p103Media = mediaRows.filter(r =>
  r.some(cell => cell && cell.includes(targetHandle))
);
console.log(`\n=== Media rows matching handle (${p103Media.length}) ===`);
p103Media.forEach((m, idx) => {
  console.log(`  [${idx + 1}] ${m[3]} | ${m[4]}x${m[5]} | ${m[7]} | ${m[8]}`);
});

const out = {
  handle: targetHandle,
  product: {
    title: p103Row[0],
    description_html: p103Row[1],
    vendor: p103Row[3],
    tags: p103Row[2] ? p103Row[2].split(',').map(t => t.trim()).filter(Boolean) : [],
    seo_title: p103Row[14] || '',
    seo_description: p103Row[15] || '',
    rating: p103Row[18],
    reviews_count: p103Row[19],
    brand: p103Row[27],
    product_type: p103Row[28],
    nicotine: p103Row[29],
    raw_row: p103Row
  },
  variants: p103Variants.map(v => ({
    opt1Name: v[4],
    opt2Name: v[5],
    opt3Name: v[6],
    opt1Value: v[7],
    opt2Value: v[8],
    opt3Value: v[9],
    sku: v[10],
    price: v[11]
  })),
  media: p103Media.map(m => ({
    url: m[3],
    width: m[4],
    height: m[5],
    alt: m[7],
    handle: m[8]
  }))
};

fs.writeFileSync('scripts/p103_extracted_data.json', JSON.stringify(out, null, 2));
console.log('\nSaved scripts/p103_extracted_data.json');
