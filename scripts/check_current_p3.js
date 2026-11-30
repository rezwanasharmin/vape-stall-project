const fs = require('fs');

const allContent = fs.readFileSync('src/data/allProducts.ts', 'utf8');
const jsonPart = allContent.replace("import { Product } from '@/types';\n\nexport const allProductsList: Product[] = ", '').replace(/;\s*$/, '');
const products = eval('(' + jsonPart + ')');

const p3 = products.find(p => p.handle === 'buy-relx-essential-2-device-uae');
console.log('Current in allProducts.ts:');
console.log('Title:', p3 ? p3.name : 'Not found');
console.log('Price:', p3 ? p3.price : 'N/A');
console.log('Image:', p3 ? p3.image : 'N/A');
console.log('Flavors:', p3 ? p3.flavors : 'N/A');
