const fs = require('fs');

const raw = fs.readFileSync('sheet_Products_no_variants.csv', 'utf8');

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

const rows = parseCSV(raw);
const p2Row = rows.find(r => r[12] === 'waka-sopro-20000-puffs-50mg-in-uae');
const header = rows[0];

console.log('--- Waka SoPro 20000 Row in sheet_Products_no_variants.csv ---');
header.forEach((h, i) => {
  if (p2Row[i]) {
    console.log(`${h}: ${p2Row[i].substring(0, 100)}`);
  }
});
