const fs = require('fs');

class CSVReader {
  constructor(filePath) {
    this.filePath = filePath;
  }

  async parseProduct(targetHandle) {
    const stream = fs.createReadStream(this.filePath, { encoding: 'utf8' });
    let currentField = '';
    let currentRow = [];
    let insideQuotes = false;
    let headers = null;
    const rows = [];

    for await (const chunk of stream) {
      for (let i = 0; i < chunk.length; i++) {
        const char = chunk[i];
        const nextChar = chunk[i + 1];

        if (char === '"') {
          if (insideQuotes && nextChar === '"') {
            currentField += '"';
            i++;
          } else {
            insideQuotes = !insideQuotes;
          }
        } else if (char === ',' && !insideQuotes) {
          currentRow.push(currentField);
          currentField = '';
        } else if ((char === '\r' || char === '\n') && !insideQuotes) {
          if (char === '\r' && nextChar === '\n') {
            i++;
          }
          currentRow.push(currentField);
          currentField = '';

          if (currentRow.length > 1) {
            if (!headers) {
              headers = currentRow.map(h => h.trim());
            } else {
              const handle = currentRow[0]?.trim();
              if (handle === targetHandle) {
                rows.push([...currentRow]);
              }
            }
          }
          currentRow = [];
        } else {
          currentField += char;
        }
      }
    }
    return { headers, rows };
  }
}

new CSVReader('sheet_Products_(with_variants).csv').parseProduct('buy-waka-blade-50000-puffs-20mg').then(({ headers, rows }) => {
  console.log('Total rows for Waka Blade 50000 20mg:', rows.length);
  if (rows.length > 0) {
    console.log('Title:', rows[0][1]);
    console.log('Tags:', rows[0][2]);
    console.log('Vendor:', rows[0][3]);
  }
  rows.forEach((r, idx) => {
    console.log(`Row ${idx}: Option1=${r[7]}, Option2=${r[8]}, Price=${r[11]}, SKU=${r[10]}`);
  });
});
