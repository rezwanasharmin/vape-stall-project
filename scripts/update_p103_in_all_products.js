const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p103_extracted_data.json', 'utf8'));
const handle = 'buy-air-bar-nano-800-puffs-0mg-disposable-vape-in-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AirBarNano800puffs0mgdisposablevape_result.webp?v=1789675764');
const tripleMangoImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/TRIPLEMANGO_result.webp?v=1789675764');
const watermelonCandyImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/WATERMELONCANDY_result.webp?v=1789675764');
const blueRazzIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/BlueRazzIce_result.webp?v=1789675764');
const blueberryIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/BlueberryIce_result_1ac2bf7f-ffe3-49fe-8c12-7424b6306ee5.webp?v=1789675764');

const flavorImages = {
  'Triple Mango': tripleMangoImg
};

const galleryImages = [
  heroImg,
  tripleMangoImg,
  watermelonCandyImg,
  blueRazzIceImg,
  blueberryIceImg
];

const flavors = [...new Set(extracted.variants.map(v => v.opt1Value).filter(Boolean))];
const quantityTypes = [...new Set(extracted.variants.map(v => v.opt2Value).filter(Boolean))];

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
  price: 35,
  priceFormatted: 'Dhs. 35.00',
  comparePrice: null,
  comparePriceFormatted: null,
  savingsFormatted: null,
  rating: 5.0,
  reviewsCount: 80,
  image: heroImg,
  altImage: tripleMangoImg,
  galleryImages,
  category: 'Disposable Vape',
  brand: 'Air Bar',
  puffs: '800 Puffs',
  nicotine: '0mg',
  inStock: true,
  isOutOfStock: false,
  flavors,
  quantityTypes,
  flavorImages,
  description: extracted.product.description_html
};

const updatedContent = content.substring(0, startIdx + prefix.length) + JSON.stringify(products, null, 2) + ';\n';
fs.writeFileSync(filePath, updatedContent, 'utf8');
console.log('Successfully updated', filePath, 'for Product #103:', handle);
