const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p24_extracted_data.json', 'utf8'));
const handle = 'buy-relx-infinity-2-plus-device-in-dubai';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImage = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/RELX_Infinity_2_Plus_Device.webp?v=1794679560');
const pearlGlitterImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/RELX_Infinity_2_Plus_Device_Pearl_Glitter.webp?v=1794679595');
const roseGoldImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/RELX_Infinity_2_Plus_Device_Rose_Gold.webp?v=1794679617');
const darkAsteroidImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/RELX_Infinity_2_Plus_Device_Dark_Asteroid.webp?v=1794679631');
const oasisHazeImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/RELX_Infinity_2_Plus_Device_Oasis_Haze.webp?v=1794679642');

const flavorImages = {
  'Pearl Glitter': pearlGlitterImg,
  'Rose Gold': roseGoldImg,
  'Dark Asteroid': darkAsteroidImg,
  'Oasis Haze': oasisHazeImg
};

const galleryImages = [
  heroImage,
  pearlGlitterImg,
  roseGoldImg,
  darkAsteroidImg,
  oasisHazeImg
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
  price: 150,
  priceFormatted: 'Dhs. 150.00',
  comparePrice: null,
  comparePriceFormatted: null,
  savingsFormatted: null,
  rating: 5.0,
  reviewsCount: 12,
  image: heroImage,
  altImage: pearlGlitterImg,
  galleryImages,
  category: 'Pods System',
  brand: 'Relx',
  inStock: true,
  isOutOfStock: false,
  flavors,
  quantityTypes,
  flavorImages,
  description: extracted.product.description_html
};

const updatedContent = content.substring(0, startIdx + prefix.length) + JSON.stringify(products, null, 2) + ';\n';
fs.writeFileSync(filePath, updatedContent, 'utf8');
console.log('Successfully updated', filePath, 'for Product #24:', handle);
