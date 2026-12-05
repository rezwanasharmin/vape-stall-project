const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p104_extracted_data.json', 'utf8'));
const handle = 'buy-air-bar-nano-800-puffs-20mg-disposable-vape-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/AirBarNano800puffs20mgdisposablevape_result.webp?v=1789909375');
const grapeImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Grape_result.webp?v=1789909375');
const strawberryImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Strawberry_result.webp?v=1789909375');
const tripleMangoImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Tripplemango_result.webp?v=1789909375');
const blackcurrantImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Blackcurrant_result.webp?v=1789909375');

const flavorImages = {
  'Grape': grapeImg,
  'Strawberry': strawberryImg,
  'Triple Mango': tripleMangoImg,
  'Blackcurrant': blackcurrantImg
};

const galleryImages = [
  heroImg,
  grapeImg,
  strawberryImg,
  tripleMangoImg,
  blackcurrantImg
];

// Opt1 = Quantity Type, Opt2 = Flavours
const quantityTypes = [...new Set(extracted.variants.map(v => v.opt1Value).filter(Boolean))];
const flavors = [...new Set(extracted.variants.map(v => v.opt2Value).filter(Boolean))];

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
  altImage: grapeImg,
  galleryImages,
  category: 'Disposable Vape',
  brand: 'Air Bar',
  puffs: '800 Puffs',
  nicotine: '20mg',
  inStock: true,
  isOutOfStock: false,
  flavors,
  quantityTypes,
  flavorImages,
  description: extracted.product.description_html
};

const updatedContent = content.substring(0, startIdx + prefix.length) + JSON.stringify(products, null, 2) + ';\n';
fs.writeFileSync(filePath, updatedContent, 'utf8');
console.log('Successfully updated', filePath, 'for Product #104:', handle);
