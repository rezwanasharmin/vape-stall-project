const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p31_extracted_data.json', 'utf8'));
const handle = 'buy-lost-mary-mt35000-puff-50mg-disposable-vape-in-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImage = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Buy_Lost_Mary_MT35000_Puff_50mg_Disposable_Vape_in_UAE.png?v=1779779456');
const berryBurstImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/lostmarymt35000turboBerryBurst.png?v=1777817960');
const blackGrapeImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/lostmarymt35000turboBlackGrape.png?v=1777817960');
const colaIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/lostmarymt35000turboColaIce.png?v=1777817960');
const peachGreenGrapeImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/lostmarymt35000turboPeachGreenGrape.png?v=1777817961');
const strawberryKiwiIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/lostmarymt35000turboStrawberryKiwiIce.png?v=1777817960');
const watermelonBubblegumImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/lostmarymt35000turboWatermelonBubblegum.png?v=1777817961');

const flavorImages = {
  'Berry Burst': berryBurstImg,
  'Black Grape': blackGrapeImg,
  'Cola Ice': colaIceImg,
  'Peach Green Grape': peachGreenGrapeImg,
  'Strawberry Kiwi Ice': strawberryKiwiIceImg,
  'Watermelon Bubblegum': watermelonBubblegumImg
};

const galleryImages = [
  heroImage,
  berryBurstImg,
  blackGrapeImg,
  colaIceImg,
  peachGreenGrapeImg,
  strawberryKiwiIceImg,
  watermelonBubblegumImg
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
  price: 40,
  priceFormatted: 'Dhs. 40.00',
  comparePrice: null,
  comparePriceFormatted: null,
  savingsFormatted: null,
  rating: 4.0,
  reviewsCount: 73,
  image: heroImage,
  altImage: berryBurstImg,
  galleryImages,
  category: 'Disposable Vape',
  brand: 'Lost Mary',
  puffs: '35,000 Puffs',
  nicotine: '50mg',
  inStock: true,
  isOutOfStock: false,
  flavors,
  quantityTypes,
  flavorImages,
  description: extracted.product.description_html
};

const updatedContent = content.substring(0, startIdx + prefix.length) + JSON.stringify(products, null, 2) + ';\n';
fs.writeFileSync(filePath, updatedContent, 'utf8');
console.log('Successfully updated', filePath, 'for Product #31:', handle);
