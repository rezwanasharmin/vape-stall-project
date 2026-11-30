const fs = require('fs');
const content = fs.readFileSync('src/data/allProducts.ts', 'utf8');

const jsonPart = content.replace("import { Product } from '@/types';\n\nexport const allProductsList: Product[] = ", '').replace(/;\s*$/, '');
const products = eval('(' + jsonPart + ')');

console.log('Total products:', products.length);
console.log('\n--- Product #1 ---');
console.log('Handle:', products[0].handle);
console.log('Title:', products[0].name);
console.log('Price:', products[0].price);
console.log('Image:', products[0].image);

console.log('\n--- Product #2 ---');
console.log('Handle:', products[1].handle);
console.log('Title:', products[1].name);
console.log('Price:', products[1].price);
console.log('Image:', products[1].image);
console.log('AltImage:', products[1].altImage);
console.log('Flavors:', products[1].flavors);
console.log('FlavorImages:', products[1].flavorImages);
console.log('GalleryImages:', products[1].galleryImages);
