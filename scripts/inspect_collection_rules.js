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
    const collections = [];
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
          if (currentRow.length > 0) collections.push([...currentRow]);
          currentRow = [];
        } else {
          currentField += char;
        }
      }
    }
    return collections;
  }
}

new CSVReader('sheet_Collections.csv').parseAll().then((rows) => {
  const headers = rows[0];
  console.log('Headers:');
  headers.forEach((h, idx) => console.log(idx, h));

  const targets = ['best-sale', 'most-popular', 'top-rated', 'new-arrivals', 'offer-vape-shop-dubai'];
  rows.forEach(r => {
    if (targets.includes(r[7])) {
      console.log('-------------------------------------------');
      console.log('Collection:', r[0], 'Handle:', r[7]);
      console.log('Sort order:', r[2], 'Num products:', r[5]);
      headers.forEach((h, idx) => {
        if (r[idx] && idx > 10 && idx < 30) {
          console.log(`  ${h}: ${r[idx]}`);
        }
      });
    }
  });
});
