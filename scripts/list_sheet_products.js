const fs = require('fs');

const raw = fs.readFileSync('sheet_Products_no_variants.csv', 'utf8');

// Parse CSV taking multi-line quotes into account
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
      if (char === '\r' && nextChar === '\n') {
        i++;
      }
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

const parsed = parseCSV(raw);
console.log('Total parsed rows:', parsed.length);
const header = parsed[0];
const titleIdx = header.indexOf('Product title');
const handleIdx = header.indexOf('URL handle');
const priceIdx = header.indexOf('Inventory value'); // or wherever price is
console.log('Indices:', { titleIdx, handleIdx, priceIdx });

console.log('--- Top 25 products in sheet_Products_no_variants.csv ---');
for (let i = 1; i < Math.min(parsed.length, 26); i++) {
  console.log(`${i}: [${parsed[i][handleIdx]}] ${parsed[i][titleIdx]}`);
}
