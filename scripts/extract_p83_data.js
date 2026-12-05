const fs = require('fs');

const targetHandle = 'buy-pod-salt-onyx-cloud-25000-puffs-5mg-in-uae';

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
const p83Row = noVariantsRows.find(r => r[12] && r[12].trim() === targetHandle);

if (!p83Row) {
  console.error('Could not find Product #83 by handle:', targetHandle);
  process.exit(1);
}

console.log('=== Product #83 from no_variants ===');
header.forEach((h, i) => {
  if (p83Row[i] && i !== 1) {
    console.log(`  ${h} [${i}]: ${p83Row[i].substring(0, 150)}`);
  }
});
console.log('  Description Length:', p83Row[1]?.length);

const variantsRows = parseCSV(fs.readFileSync('sheet_Products_(with_variants).csv', 'utf8'));
const p83Variants = variantsRows.filter(r => r[0] && r[0].trim() === targetHandle);
console.log(`\nTotal variant rows found: ${p83Variants.length}`);
p83Variants.forEach((v, idx) => {
  console.log(`  [${idx + 1}] Opt1(${v[4]})=${v[7]} | Opt2(${v[5]})=${v[8]} | Price=${v[11]}`);
});

const mediaRows = parseCSV(fs.readFileSync('sheet_Media_Images_Real.csv', 'utf8'));
const p83Media = mediaRows.filter(r =>
  r.some(cell => cell && cell.includes(targetHandle))
);
console.log(`\n=== Media rows matching handle (${p83Media.length}) ===`);
p83Media.forEach((m, idx) => {
  console.log(`  [${idx + 1}] ${m[3]} | ${m[4]}x${m[5]} | ${m[7]} | ${m[8]}`);
});

const out = {
  handle: targetHandle,
  product: {
    title: p83Row[0],
    description_html: p83Row[1],
    vendor: p83Row[3],
    tags: p83Row[2] ? p83Row[2].split(',').map(t => t.trim()).filter(Boolean) : [],
    seo_title: p83Row[14] || '',
    seo_description: p83Row[15] || '',
    rating: p83Row[18],
    reviews_count: p83Row[19],
    brand: p83Row[27],
    product_type: p83Row[28],
    nicotine: p83Row[29],
    raw_row: p83Row
  },
  variants: p83Variants.map(v => ({
    opt1Name: v[4],
    opt2Name: v[5],
    opt3Name: v[6],
    opt1Value: v[7],
    opt2Value: v[8],
    opt3Value: v[9],
    sku: v[10],
    price: v[11]
  })),
  media: p83Media.map(m => ({
    url: m[3],
    width: m[4],
    height: m[5],
    alt: m[6],
    title: m[7],
    handle: m[8]
  }))
};

fs.writeFileSync('scripts/p83_extracted_data.json', JSON.stringify(out, null, 2));
console.log('\nSaved scripts/p83_extracted_data.json');
