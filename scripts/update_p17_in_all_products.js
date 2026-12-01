const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p17_extracted_data.json', 'utf8'));
const handle = 'buy-oxva-xlim-pro-2-pod-kit-1300mah-30w-dubai';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImage = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/OXVA_Xlim_Pro_2_Pod_Kit_1300mAh_30W.webp?v=1794652417');
const blackWarriorImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/OXVA_Xlim_Pro_2_Pod_Kit_1300mAh_30W_Black_Warrior.webp?v=1794652431');
const brownPythonImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/OXVA_Xlim_Pro_2_Pod_Kit_1300mAh_30W_Brown_Python.webp?v=1794652445');
const jungleGreenImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/OXVA_Xlim_Pro_2_Pod_Kit_1300mAh_30W_Jungle_Green.webp?v=1794652459');
const amberOrangeImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/OXVA_Xlim_Pro_2_Pod_Kit_1300mAh_30W_Amber_Orange.webp?v=1794652478');

const flavorImages = {
  'Black Warrior': blackWarriorImg,
  'Brown Python': brownPythonImg,
  'Jungle Green': jungleGreenImg,
  'Amber Orange': amberOrangeImg
};

const galleryImages = [
  heroImage,
  blackWarriorImg,
  brownPythonImg,
  jungleGreenImg,
  amberOrangeImg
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
  price: 135,
  priceFormatted: 'Dhs. 135.00',
  comparePrice: null,
  comparePriceFormatted: null,
  savingsFormatted: null,
  rating: 5.0,
  reviewsCount: 50,
  image: heroImage,
  altImage: blackWarriorImg,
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
console.log('Successfully updated', filePath, 'for Product #17:', handle);
