const fs = require('fs');

// 1. Read sheet_Products_no_variants.csv
const noVariantsRaw = fs.readFileSync('sheet_Products_no_variants.csv', 'utf8');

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

const noVariantsRows = parseCSV(noVariantsRaw);
const header = noVariantsRows[0];
const p2Row = noVariantsRows.find(r => r[12] === 'waka-sopro-20000-puffs-50mg-in-uae');

console.log('Product #2 from no_variants:');
console.log('Title:', p2Row[0]);
console.log('Handle:', p2Row[12]);
console.log('Vendor:', p2Row[3]);
console.log('Category:', p2Row[5]);
console.log('Tags:', p2Row[2]);
console.log('SEO Title:', p2Row[14]);
console.log('SEO Description:', p2Row[15]);
console.log('Average Rating:', p2Row[18]);
console.log('Reviewers:', p2Row[19]);
console.log('Description Length:', p2Row[1]?.length);

// 2. Read variants
const variantsRaw = fs.readFileSync('sheet_Products_(with_variants).csv', 'utf8');
const variantLines = variantsRaw.split('\n').filter(l => l.includes('waka-sopro-20000-puffs-50mg-in-uae'));

console.log('\nTotal variant rows found:', variantLines.length);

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

const parsedVariants = variantLines.map(l => {
  const p = parseLine(l);
  return {
    quantity: p[7],
    flavor: p[8],
    sku: p[10],
    price: parseFloat(p[11]) || 50
  };
});

console.log('\nVariants summary:');
parsedVariants.forEach((v, i) => console.log(`${i+1}: ${v.quantity} | ${v.flavor} | Price: Dhs. ${v.price}`));

// Save extracted data for next step
fs.writeFileSync('scripts/p2_extracted_data.json', JSON.stringify({
  product: {
    title: p2Row[0],
    handle: p2Row[12],
    description_html: p2Row[1],
    vendor: 'Waka',
    category: 'Disposable Vape',
    tags: p2Row[2].split(',').map(t => t.trim()),
    seo_title: p2Row[14],
    seo_description: p2Row[15],
    rating: 4.8,
    reviews_count: 66,
    puffs: '20,000 Puffs',
    nicotine: '50mg'
  },
  variants: parsedVariants
}, null, 2));

console.log('\nSaved scripts/p2_extracted_data.json');
