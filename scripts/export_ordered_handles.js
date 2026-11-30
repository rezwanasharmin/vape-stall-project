const fs = require('fs');
const content = fs.readFileSync('sheet_Products_no_variants.csv', 'utf8');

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

const rows = parseCSV(content);
const header = rows[0];
const titleIdx = header.indexOf('Product title');
const handleIdx = header.indexOf('URL handle');

const orderedHandles = [];
for (let i = 1; i < rows.length; i++) {
  const handle = rows[i][handleIdx]?.trim();
  const title = rows[i][titleIdx]?.trim();
  if (handle) {
    orderedHandles.push({ index: i, handle, title });
  }
}

console.log('Total ordered products:', orderedHandles.length);
fs.writeFileSync('src/data/orderedSheetHandles.json', JSON.stringify(orderedHandles.map(h => h.handle), null, 2));
console.log('Saved src/data/orderedSheetHandles.json with', orderedHandles.length, 'handles');
