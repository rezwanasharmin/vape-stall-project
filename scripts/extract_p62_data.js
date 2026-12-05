const fs = require('fs');

const targetHandle = 'buy-elf-bar-raya-d3-pro-30000-puffs-50mg-disposable-vape-in-uae';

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
const p62Row = noVariantsRows.find(r => r[12] && r[12].trim() === targetHandle);

if (!p62Row) {
  console.error('Could not find Product #62 by handle:', targetHandle);
  process.exit(1);
}

console.log('=== Product #62 from no_variants ===');
header.forEach((h, i) => {
  if (p62Row[i] && i !== 1) {
    console.log(`  ${h} [${i}]: ${p62Row[i].substring(0, 150)}`);
  }
});
console.log('  Description Length:', p62Row[1]?.length);

const variantsRows = parseCSV(fs.readFileSync('sheet_Products_(with_variants).csv', 'utf8'));
const p62Variants = variantsRows.filter(r => r[0] && r[0].trim() === targetHandle);
console.log(`\nTotal variant rows found: ${p62Variants.length}`);
p62Variants.forEach((v, idx) => {
  console.log(`  [${idx + 1}] Opt1(${v[4]})=${v[7]} | Opt2(${v[5]})=${v[8]} | Price=${v[11]}`);
});

const mediaRows = parseCSV(fs.readFileSync('sheet_Media_Images_Real.csv', 'utf8'));
const p62Media = mediaRows.filter(r =>
  r.some(cell => cell && cell.includes(targetHandle))
);
console.log(`\n=== Media rows matching handle (${p62Media.length}) ===`);
p62Media.forEach((m, idx) => {
  console.log(`  [${idx + 1}] ${m[3]} | ${m[4]}x${m[5]} | ${m[7]} | ${m[8]}`);
});

const out = {
  handle: targetHandle,
  product: {
    title: p62Row[0],
    description_html: p62Row[1],
    vendor: p62Row[3],
    tags: p62Row[2] ? p62Row[2].split(',').map(t => t.trim()).filter(Boolean) : [],
    seo_title: p62Row[14] || '',
    seo_description: p62Row[15] || '',
    rating: p62Row[18],
    reviews_count: p62Row[19],
    brand: p62Row[27],
    product_type: p62Row[28],
    nicotine: p62Row[29],
    raw_row: p62Row
  },
  variants: p62Variants.map(v => ({
    opt1Name: v[4],
    opt2Name: v[5],
    opt3Name: v[6],
    opt1Value: v[7],
    opt2Value: v[8],
    opt3Value: v[9],
    sku: v[10],
    price: v[11]
  })),
  media: p62Media.map(m => ({
    url: m[3],
    width: m[4],
    height: m[5],
    alt: m[6],
    title: m[7],
    handle: m[8]
  }))
};

fs.writeFileSync('scripts/p62_extracted_data.json', JSON.stringify(out, null, 2));
console.log('\nSaved scripts/p62_extracted_data.json');
