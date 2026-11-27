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
    let headers = null;
    let rowCount = 0;

    const productsMap = new Map();

    for await (const chunk of stream) {
      for (let i = 0; i < chunk.length; i++) {
        const char = chunk[i];
        const nextChar = chunk[i + 1];

        if (char === '"') {
          if (insideQuotes && nextChar === '"') {
            currentField += '"';
            i++; // skip escaped quote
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
              rowCount++;
              const handle = currentRow[0]?.trim();
              if (handle) {
                if (!productsMap.has(handle)) {
                  productsMap.set(handle, {
                    handle: handle,
                    title: currentRow[1]?.trim() || '',
                    tags: currentRow[2]?.split(',').map(t => t.trim()).filter(Boolean) || [],
                    vendor: currentRow[3]?.trim() || '',
                    seo_title: currentRow[12]?.trim() || '',
                    seo_description: currentRow[13]?.trim() || '',
                    description_html: currentRow[16] || '',
                    variants: [],
                    flavors: new Set(),
                    quantityTypes: new Set(),
                    minPrice: 999999,
                    maxPrice: 0,
                  });
                }

                const p = productsMap.get(handle);
                const opt1Name = currentRow[4]?.trim() || '';
                const opt2Name = currentRow[5]?.trim() || '';
                const opt1Val = currentRow[7]?.trim() || '';
                const opt2Val = currentRow[8]?.trim() || '';
                const price = parseFloat(currentRow[11]) || 0;
                const sku = currentRow[10]?.trim() || '';
                const inventory = parseInt(currentRow[14], 10) || 50;

                if (opt1Val) p.flavors.add(opt1Val);
                if (opt2Val) p.quantityTypes.add(opt2Val);
                if (price > 0) {
                  if (price < p.minPrice) p.minPrice = price;
                  if (price > p.maxPrice) p.maxPrice = price;
                }

                p.variants.push({
                  flavor: opt1Val,
                  quantity_type: opt2Val,
                  sku: sku,
                  price: price,
                  inventory_quantity: inventory,
                });
              }
            }
          }
          currentRow = [];
        } else {
          currentField += char;
        }
      }
    }

    return { rowCount, productsMap };
  }
}

async function run() {
  console.log('Parsing sheet_data.csv...');
  const reader = new CSVReader('sheet_data.csv');
  const { rowCount, productsMap } = await reader.parseAll();
  console.log(`Finished parsing! Total rows: ${rowCount}, Total unique products: ${productsMap.size}`);

  let totalVariants = 0;
  for (const p of productsMap.values()) {
    totalVariants += p.variants.length;
  }
  console.log(`Total variants across all products: ${totalVariants}`);

  // Sample 3 products
  const sample = Array.from(productsMap.values()).slice(0, 3);
  sample.forEach(s => {
    console.log(`\nProduct: [${s.handle}]`);
    console.log(`Title: ${s.title}`);
    console.log(`Vendor: ${s.vendor}`);
    console.log(`Tags:`, s.tags);
    console.log(`Flavors count: ${s.flavors.size}`);
    console.log(`Quantity types:`, Array.from(s.quantityTypes));
    console.log(`Price range: ${s.minPrice} - ${s.maxPrice}`);
    console.log(`Variants count: ${s.variants.length}`);
  });
}

run().catch(console.error);
