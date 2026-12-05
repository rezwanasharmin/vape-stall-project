const fs = require('fs');

const targetHandle = 'vozol-star-20000-puffs-50mg-disposable-vape-in-uae';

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
const p71Row = noVariantsRows.find(r => r[12] && r[12].trim() === targetHandle);

if (!p71Row) {
  console.error('Could not find Product #71 by handle:', targetHandle);
  process.exit(1);
}

console.log('=== Product #71 from no_variants ===');
header.forEach((h, i) => {
  if (p71Row[i] && i !== 1) {
    console.log(`  ${h} [${i}]: ${p71Row[i].substring(0, 150)}`);
  }
});
console.log('  Description Length:', p71Row[1]?.length);

const variantsRows = parseCSV(fs.readFileSync('sheet_Products_(with_variants).csv', 'utf8'));
const p71Variants = variantsRows.filter(r => r[0] && r[0].trim() === targetHandle);
console.log(`\nTotal variant rows found: ${p71Variants.length}`);
p71Variants.forEach((v, idx) => {
  console.log(`  [${idx + 1}] Opt1(${v[4]})=${v[7]} | Opt2(${v[5]})=${v[8]} | Price=${v[11]}`);
});

const mediaRows = parseCSV(fs.readFileSync('sheet_Media_Images_Real.csv', 'utf8'));
const p71Media = mediaRows.filter(r =>
  r.some(cell => cell && cell.includes(targetHandle))
);
console.log(`\n=== Media rows matching handle (${p71Media.length}) ===`);
p71Media.forEach((m, idx) => {
  console.log(`  [${idx + 1}] ${m[3]} | ${m[4]}x${m[5]} | ${m[7]} | ${m[8]}`);
});

const out = {
  handle: targetHandle,
  product: {
    title: p71Row[0],
    description_html: p71Row[1],
    vendor: p71Row[3],
    tags: p71Row[2] ? p71Row[2].split(',').map(t => t.trim()).filter(Boolean) : [],
    seo_title: p71Row[14] || '',
    seo_description: p71Row[15] || '',
    rating: p71Row[18],
    reviews_count: p71Row[19],
    brand: p71Row[27],
    product_type: p71Row[28],
    nicotine: p71Row[29],
    raw_row: p71Row
  },
  variants: p71Variants.map(v => ({
    opt1Name: v[4],
    opt2Name: v[5],
    opt3Name: v[6],
    opt1Value: v[7],
    opt2Value: v[8],
    opt3Value: v[9],
    sku: v[10],
    price: v[11]
  })),
  media: p71Media.map(m => ({
    url: m[3],
    width: m[4],
    height: m[5],
    alt: m[6],
    title: m[7],
    handle: m[8]
  }))
};

fs.writeFileSync('scripts/p71_extracted_data.json', JSON.stringify(out, null, 2));
console.log('\nSaved scripts/p71_extracted_data.json');
