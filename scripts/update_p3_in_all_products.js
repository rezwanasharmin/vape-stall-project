const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p3_extracted_data.json', 'utf8'));
const allProductsContent = fs.readFileSync('src/data/allProducts.ts', 'utf8');

const jsonPart = allProductsContent.replace("import { Product } from '@/types';\n\nexport const allProductsList: Product[] = ", '').replace(/;\s*$/, '');
const products = eval('(' + jsonPart + ')');

const p3Index = products.findIndex(p => p.handle === 'buy-relx-essential-2-device-uae');
console.log('Found Product #3 at index:', p3Index);

if (p3Index === -1) {
  console.error('Could not find Product #3 in allProductsList');
  process.exit(1);
}

const heroImage = "https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0794%2F2737%2F1238%2Ffiles%2FRELXEssential2Device.webp%3Fv%3D1791982119";
const orangeImage = "https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0794%2F2737%2F1238%2Ffiles%2FRELX_Essential_2_Device_Orange.webp%3Fv%3D1791982184";
const greyImage = "https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0794%2F2737%2F1238%2Ffiles%2FRELX_Essential_2_Device_grey.webp%3Fv%3D1791982170";

products[p3Index] = {
  id: products[p3Index].id || "prod-relx-essential-2",
  name: extracted.product.title,
  handle: extracted.product.handle,
  price: 135,
  priceFormatted: "Dhs. 135.00",
  comparePrice: null,
  comparePriceFormatted: null,
  savingsFormatted: null,
  rating: 4.8,
  reviewsCount: 55,
  image: heroImage,
  altImage: orangeImage,
  galleryImages: [
    heroImage,
    orangeImage,
    greyImage
  ],
  category: "Pods System",
  brand: "RELX",
  nicotine: "Pod Device",
  inStock: true,
  isOutOfStock: false,
  flavors: [
    "Orange",
    "Grey"
  ],
  quantityTypes: [
    "1Pc/1Device"
  ],
  flavorImages: {
    "Orange": orangeImage,
    "Grey": greyImage
  },
  description: extracted.product.description_html
};

const newFileContent = `import { Product } from '@/types';\n\nexport const allProductsList: Product[] = ${JSON.stringify(products, null, 2)};\n`;
fs.writeFileSync('src/data/allProducts.ts', newFileContent, 'utf8');

console.log('Successfully updated Product #3 in src/data/allProducts.ts:');
console.log('Handle:', products[p3Index].handle);
console.log('Title:', products[p3Index].name);
console.log('Colors/Flavors:', products[p3Index].flavors);
console.log('Gallery images count:', products[p3Index].galleryImages.length);
