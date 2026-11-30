const fs = require('fs');

class CSVReader {
  constructor(filePath) {
    this.filePath = filePath;
  }

  async parseAll() {
    const stream = fs.createReadStream(this.filePath, { encoding: 'utf8' });
    let currentField = '';
    let currentRow = [];
    let insideQuotes = false;
    const products = [];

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

          if (currentRow.length > 0) {
            products.push([...currentRow]);
          }
          currentRow = [];
        } else {
          currentField += char;
        }
      }
    }
    return products;
  }
}

new CSVReader('sheet_Products_no_variants.csv').parseAll().then((rows) => {
  console.log('Total product rows in sheet:', rows.length - 1);
  console.log('--- First 20 Products in Google Sheet Order ---');
  for (let i = 1; i <= Math.min(25, rows.length - 1); i++) {
    const title = rows[i][0]?.trim();
    console.log(`${i}. ${title}`);
  }
});
