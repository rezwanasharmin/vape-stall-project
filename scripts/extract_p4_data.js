const fs = require('fs');

const targetHandle = 'buy-nasty-smooth-series-20mg-salt-nicotine-uae';

// 1. Parse sheet_Products_no_variants.csv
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
const p4Row = noVariantsRows.find(r => r[12] && r[12].trim() === targetHandle);

if (!p4Row) {
  console.error('Could not find Product #4 by handle:', targetHandle);
  process.exit(1);
}

console.log('Product #4 from no_variants:');
header.forEach((h, i) => {
  if (p4Row[i] && i !== 1) {
    console.log(`  ${h} [${i}]: ${p4Row[i].substring(0, 120)}`);
  }
});
console.log('  Description Length:', p4Row[1]?.length);

// 2. Parse variants from sheet_Products_(with_variants).csv
const variantsRaw = fs.readFileSync('sheet_Products_(with_variants).csv', 'utf8');
const lines = variantsRaw.split('\n');
const variantHeader = lines[0];

function parseLine(text) {
  const res = [];
  let cur = '';
  let inQ = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (c === '"') {
      if (inQ && text[i + 1] === '"') { cur += '"'; i++; }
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

const variantLines = lines.filter(l => l.startsWith(`"${targetHandle}"`));
console.log('\nTotal variant rows found (startsWith handle):', variantLines.length);

const parsedVariants = variantLines.map(l => {
  const p = parseLine(l);
  return {
    handle: p[0],
    title: p[1],
    opt1Name: p[4],
    opt2Name: p[5],
    opt3Name: p[6],
    opt1Value: p[7],
    opt2Value: p[8],
    opt3Value: p[9],
    sku: p[10],
    price: parseFloat(p[11]) || 0
  };
});

console.log('\nVariants summary:');
parsedVariants.forEach((v, i) => {
  console.log(`${i + 1}: ${v.opt1Name}="${v.opt1Value}" | ${v.opt2Name}="${v.opt2Value}" | Price: Dhs. ${v.price} | SKU: ${v.sku}`);
});

let rating = 4.9;
try {
  const rObj = JSON.parse(p4Row[18]);
  if (rObj && rObj.value) rating = parseFloat(rObj.value);
} catch (e) {}

const reviewsCount = parseInt(p4Row[19], 10) || 40;

fs.writeFileSync('scripts/p4_extracted_data.json', JSON.stringify({
  product: {
    title: p4Row[0],
    handle: p4Row[12].trim(),
    description_html: p4Row[1],
    vendor: 'Nasty',
    category: 'E-Liquid',
    tags: p4Row[2].split(',').map(t => t.trim()).filter(Boolean),
    seo_title: p4Row[14],
    seo_description: p4Row[15],
    rating,
    reviews_count: reviewsCount,
    nicotine: '20mg',
    option1_name: p4Row[7],
    option2_name: p4Row[8]
  },
  variants: parsedVariants
}, null, 2));

console.log('\nSaved scripts/p4_extracted_data.json');
