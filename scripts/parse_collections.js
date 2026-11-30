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

          if (currentRow.length > 0) {
            collections.push([...currentRow]);
          }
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
  console.log('Total collections:', rows.length - 1);
  for (let i = 1; i < rows.length; i++) {
    console.log(`${i}. Title: "${rows[i][0]}", Handle: "${rows[i][7]}"`);
  }
});
