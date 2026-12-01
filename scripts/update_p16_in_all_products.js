const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p16_extracted_data.json', 'utf8'));
const handle = 'buy-oxva-xlim-pro-pod-system-kit-30w-1000mah-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImage = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/OXVAXlimProPodSystemKit.webp?v=1793978861');
const denimGreenImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/OXVAXlimProPodSystemKitDenimGreen.webp?v=1793978868');
const gleamyPinkImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/OXVAXlimProPodSystemKitGLEAMYPINK.webp?v=1793978882');
const kingkongPinkImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/OXVAXLIMPROPODSYSTEMKITKINGKONGPINK.webp?v=1793978891');
const darkWoodImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/OXVAXlimProPodSystemKitDARKWOOD.webp?v=1793978900');

const flavorImages = {
  'Denim Green': denimGreenImg,
  'Gleamy Pink': gleamyPinkImg,
  'Kingkong Pink': kingkongPinkImg,
  'Brown Wood': darkWoodImg
};

const galleryImages = [
  heroImage,
  denimGreenImg,
  gleamyPinkImg,
  kingkongPinkImg,
  darkWoodImg
];

const flavors = [...new Set(extracted.variants.map(v => v.opt1Value).filter(Boolean))];
const quantityTypes = ['1Pc/1Device'];

const filePath = 'src/data/allProducts.ts';
const content = fs.readFileSync(filePath, 'utf8');

const prefix = 'export const allProductsList: Product[] = ';
const startIdx = content.indexOf(prefix);
if (startIdx === -1) {
  console.error('Could not find allProductsList in', filePath);
  process.exit(1);
}

const jsonStr = content.substring(startIdx + prefix.length).trim().replace(/;$/, '');
const products = JSON.parse(jsonStr);

const idx = products.findIndex(p => p.handle === handle);
if (idx === -1) {
  console.error('Product not found in allProductsList:', handle);
  process.exit(1);
}

console.log(`Found ${handle} at index ${idx} (id: ${products[idx].id})`);

products[idx] = {
  ...products[idx],
  name: extracted.product.title,
  price: 99,
  priceFormatted: 'Dhs. 99.00',
  comparePrice: null,
  comparePriceFormatted: null,
  savingsFormatted: null,
  rating: 4.8,
  reviewsCount: 30,
  image: heroImage,
  altImage: denimGreenImg,
  galleryImages,
  category: 'Pods System',
  brand: 'OXVA',
  inStock: true,
  isOutOfStock: false,
  flavors,
  quantityTypes,
  flavorImages,
  description: extracted.product.description_html
};

const updatedContent = content.substring(0, startIdx + prefix.length) + JSON.stringify(products, null, 2) + ';\n';
fs.writeFileSync(filePath, updatedContent, 'utf8');
console.log('Successfully updated', filePath, 'for Product #16:', handle);
