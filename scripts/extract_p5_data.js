const fs = require('fs');

const targetHandle = 'buy-waka-sopro-pa10000-puffs-50mg-in-uae';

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

// 1. sheet_Products_no_variants.csv
const noVariantsRows = parseCSV(fs.readFileSync('sheet_Products_no_variants.csv', 'utf8'));
const header = noVariantsRows[0];
const p5Row = noVariantsRows.find(r => r[12] && r[12].trim() === targetHandle);

if (!p5Row) {
  console.error('Could not find Product #5 by handle:', targetHandle);
  process.exit(1);
}

console.log('=== Product #5 from no_variants ===');
header.forEach((h, i) => {
  if (p5Row[i] && i !== 1) {
    console.log(`  ${h} [${i}]: ${p5Row[i].substring(0, 150)}`);
  }
});
console.log('  Description Length:', p5Row[1]?.length);

// 2. sheet_Products_(with_variants).csv
const variantsRows = parseCSV(fs.readFileSync('sheet_Products_(with_variants).csv', 'utf8'));
const vHeader = variantsRows[0];
console.log('\n=== Variant CSV header ===');
console.log(vHeader.map((h, i) => `${i}:${h}`).join(' | '));

const p5Variants = variantsRows.filter(r => r[0] && r[0].trim() === targetHandle);
console.log(`\nTotal variant rows found: ${p5Variants.length}`);
p5Variants.forEach((v, idx) => {
  console.log(`  [${idx + 1}] Opt1(${v[4]})=${v[7]} | Opt2(${v[5]})=${v[8]} | Opt3(${v[6]})=${v[9]} | SKU=${v[10]} | Price=${v[11]} | Compare=${v[12]} | Inv=${v[13]} | Img=${v[14]}`);
});

// 3. sheet_Media_Images_Real.csv
const mediaRows = parseCSV(fs.readFileSync('sheet_Media_Images_Real.csv', 'utf8'));
const mHeader = mediaRows[0];
const p5Media = mediaRows.filter(r =>
  r.some(cell => cell && (
    cell.includes(targetHandle) ||
    cell.toLowerCase().includes('pa10000') ||
    cell.toLowerCase().includes('pa_10000') ||
    cell.toLowerCase().includes('pa-10000')
  ))
);
console.log(`\n=== Media rows matching handle/PA10000 (${p5Media.length}) ===`);
console.log('Media header:', mHeader.join(' | '));
p5Media.forEach((m, idx) => {
  console.log(`  [${idx + 1}] ${m.join(' | ')}`);
});

// Save extracted JSON
const out = {
  handle: targetHandle,
  product: {
    title: p5Row[0],
    description_html: p5Row[1],
    vendor: p5Row[3],
    category: p5Row[4],
    tags: p5Row[5] ? p5Row[5].split(',').map(t => t.trim()).filter(Boolean) : [],
    seo_title: p5Row[10] || '',
    seo_description: p5Row[11] || '',
    raw_row: p5Row
  },
  variants: p5Variants.map(v => ({
    opt1Name: v[4],
    opt2Name: v[5],
    opt3Name: v[6],
    opt1Value: v[7],
    opt2Value: v[8],
    opt3Value: v[9],
    sku: v[10],
    price: v[11],
    compare_at_price: v[12],
    inventory: v[13],
    image: v[14]
  })),
  media: p5Media
};

fs.writeFileSync('scripts/p5_extracted_data.json', JSON.stringify(out, null, 2));
console.log('\nSaved scripts/p5_extracted_data.json');
