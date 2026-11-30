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
const p3Row = noVariantsRows.find(r => r[12] && r[12].includes('buy-relx-essential-2-device-uae'));

if (!p3Row) {
  console.error('Could not find Product #3 by handle buy-relx-essential-2-device-uae');
  // Search by title
  const foundByTitle = noVariantsRows.find(r => r[0] && r[0].toLowerCase().includes('relx essential 2'));
  console.log('Found by title:', foundByTitle ? foundByTitle[12] : 'NONE');
  process.exit(1);
}

console.log('Product #3 from no_variants:');
console.log('Title:', p3Row[0]);
console.log('Handle:', p3Row[12]);
console.log('Vendor:', p3Row[3]);
console.log('Category:', p3Row[5]);
console.log('Category path:', p3Row[6]);
console.log('Tags:', p3Row[2]);
console.log('Option 1 name:', p3Row[7]);
console.log('Option 2 name:', p3Row[8]);
console.log('Option 3 name:', p3Row[9]);
console.log('SEO Title:', p3Row[14]);
console.log('SEO Description:', p3Row[15]);
console.log('Average Rating:', p3Row[18]);
console.log('Reviewers:', p3Row[19]);
console.log('Description Length:', p3Row[1]?.length);

// 2. Read variants
const variantsRaw = fs.readFileSync('sheet_Products_(with_variants).csv', 'utf8');
const variantLines = variantsRaw.split('\n').filter(l => l.includes('buy-relx-essential-2-device-uae'));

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
    handle: p[0],
    title: p[1],
    opt1Name: header ? 'Color' : 'Option 1',
    opt1Value: p[7],
    opt2Value: p[8],
    sku: p[10],
    price: parseFloat(p[11]) || 45
  };
});

console.log('\nVariants summary:');
parsedVariants.forEach((v, i) => console.log(`${i+1}: Opt1: "${v.opt1Value}", Opt2: "${v.opt2Value}", Price: Dhs. ${v.price}, SKU: ${v.sku}`));

// Save extracted data
fs.writeFileSync('scripts/p3_extracted_data.json', JSON.stringify({
  product: {
    title: p3Row[0],
    handle: p3Row[12],
    description_html: p3Row[1],
    vendor: 'RELX',
    category: 'Pods System',
    tags: p3Row[2].split(',').map(t => t.trim()),
    seo_title: p3Row[14],
    seo_description: p3Row[15],
    rating: 4.9,
    reviews_count: 58,
    nicotine: 'Pod Device'
  },
  variants: parsedVariants
}, null, 2));

console.log('\nSaved scripts/p3_extracted_data.json');
