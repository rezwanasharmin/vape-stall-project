const fs = require('fs');

const targetHandle = 'buy-oxva-xlim-pro-pod-system-kit-30w-1000mah-uae';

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
const p16Row = noVariantsRows.find(r => r[12] && r[12].trim() === targetHandle);

if (!p16Row) {
  console.error('Could not find Product #16 by handle:', targetHandle);
  process.exit(1);
}

console.log('=== Product #16 from no_variants ===');
header.forEach((h, i) => {
  if (p16Row[i] && i !== 1) {
    console.log(`  ${h} [${i}]: ${p16Row[i].substring(0, 150)}`);
  }
});
console.log('  Description Length:', p16Row[1]?.length);

const variantsRows = parseCSV(fs.readFileSync('sheet_Products_(with_variants).csv', 'utf8'));
const p16Variants = variantsRows.filter(r => r[0] && r[0].trim() === targetHandle);
console.log(`\nTotal variant rows found: ${p16Variants.length}`);
p16Variants.forEach((v, idx) => {
  console.log(`  [${idx + 1}] Opt1(${v[4]})=${v[7]} | Opt2(${v[5]})=${v[8]} | Price=${v[11]}`);
});

const mediaRows = parseCSV(fs.readFileSync('sheet_Media_Images_Real.csv', 'utf8'));
const p16Media = mediaRows.filter(r =>
  r.some(cell => cell && cell.includes(targetHandle))
);
console.log(`\n=== Media rows matching handle (${p16Media.length}) ===`);
p16Media.forEach((m, idx) => {
  console.log(`  [${idx + 1}] ${m[3]} | ${m[4]}x${m[5]} | ${m[7]} | ${m[8]}`);
});

const out = {
  handle: targetHandle,
  product: {
    title: p16Row[0],
    description_html: p16Row[1],
    vendor: p16Row[3],
    tags: p16Row[2] ? p16Row[2].split(',').map(t => t.trim()).filter(Boolean) : [],
    seo_title: p16Row[14] || '',
    seo_description: p16Row[15] || '',
    rating: p16Row[18],
    reviews_count: p16Row[19],
    brand: p16Row[27],
    product_type: p16Row[28],
    nicotine: p16Row[29],
    raw_row: p16Row
  },
  variants: p16Variants.map(v => ({
    opt1Name: v[4],
    opt2Name: v[5],
    opt3Name: v[6],
    opt1Value: v[7],
    opt2Value: v[8],
    opt3Value: v[9],
    sku: v[10],
    price: v[11]
  })),
  media: p16Media.map(m => ({
    url: m[3],
    width: m[4],
    height: m[5],
    alt: m[6],
    title: m[7],
    handle: m[8]
  }))
};

fs.writeFileSync('scripts/p16_extracted_data.json', JSON.stringify(out, null, 2));
console.log('\nSaved scripts/p16_extracted_data.json');
