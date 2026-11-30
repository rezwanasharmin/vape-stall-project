const fs = require('fs');

const p3 = JSON.parse(fs.readFileSync('scripts/p3_extracted_data.json', 'utf8'));
console.log('Title:', p3.product.title);
console.log('SEO Description:', p3.product.seo_description);

// Let's parse all columns of p2Row from no_variants
const noVariantsRaw = fs.readFileSync('sheet_Products_no_variants.csv', 'utf8');
const lines = noVariantsRaw.split('\n');

const line = lines.find(l => l.includes('buy-relx-essential-2-device-uae'));
console.log('Line snippet:', line ? line.substring(0, 300) : 'none');
