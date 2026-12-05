const fs = require('fs');

const targetHandle = 'buy-pod-salt-pearl-pro-10000-puffs-20mg-in-uae';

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
const p80Row = noVariantsRows.find(r => r[12] && r[12].trim() === targetHandle);

if (!p80Row) {
  console.error('Could not find Product #80 by handle:', targetHandle);
  process.exit(1);
}

console.log('=== Product #80 from no_variants ===');
header.forEach((h, i) => {
  if (p80Row[i] && i !== 1) {
    console.log(`  ${h} [${i}]: ${p80Row[i].substring(0, 150)}`);
  }
});
console.log('  Description Length:', p80Row[1]?.length);

const variantsRows = parseCSV(fs.readFileSync('sheet_Products_(with_variants).csv', 'utf8'));
const p80Variants = variantsRows.filter(r => r[0] && r[0].trim() === targetHandle);
console.log(`\nTotal variant rows found: ${p80Variants.length}`);
p80Variants.forEach((v, idx) => {
  console.log(`  [${idx + 1}] Opt1(${v[4]})=${v[7]} | Opt2(${v[5]})=${v[8]} | Price=${v[11]}`);
});

const mediaRows = parseCSV(fs.readFileSync('sheet_Media_Images_Real.csv', 'utf8'));
const p80Media = mediaRows.filter(r =>
  r.some(cell => cell && cell.includes(targetHandle))
);
console.log(`\n=== Media rows matching handle (${p80Media.length}) ===`);
p80Media.forEach((m, idx) => {
  console.log(`  [${idx + 1}] ${m[3]} | ${m[4]}x${m[5]} | ${m[7]} | ${m[8]}`);
});

const out = {
  handle: targetHandle,
  product: {
    title: p80Row[0],
    description_html: p80Row[1],
    vendor: p80Row[3],
    tags: p80Row[2] ? p80Row[2].split(',').map(t => t.trim()).filter(Boolean) : [],
    seo_title: p80Row[14] || '',
    seo_description: p80Row[15] || '',
    rating: p80Row[18],
    reviews_count: p80Row[19],
    brand: p80Row[27],
    product_type: p80Row[28],
    nicotine: p80Row[29],
    raw_row: p80Row
  },
  variants: p80Variants.map(v => ({
    opt1Name: v[4],
    opt2Name: v[5],
    opt3Name: v[6],
    opt1Value: v[7],
    opt2Value: v[8],
    opt3Value: v[9],
    sku: v[10],
    price: v[11]
  })),
  media: p80Media.map(m => ({
    url: m[3],
    width: m[4],
    height: m[5],
    alt: m[6],
    title: m[7],
    handle: m[8]
  }))
};

fs.writeFileSync('scripts/p80_extracted_data.json', JSON.stringify(out, null, 2));
console.log('\nSaved scripts/p80_extracted_data.json');
