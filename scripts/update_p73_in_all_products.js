const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p73_extracted_data.json', 'utf8'));
const handle = 'vozol-star-8000-puffs-50mg-vape-in-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VozolStar8000Puffs50mg.webp?v=1784294069');
const mixedBerriesImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VozolStarMixedBerriesflavor.webp?v=1784294069');
const peachMangoWatermelonImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VozolStarPeachMangoWatermelonflavor.webp?v=1784294069');
const blackberryIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VozolStarBlackberryIceflavor.webp?v=1784294069');
const coolMintImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VozolStarCoolMintflavor.webp?v=1784294069');
const grapeIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VozolStarGrapeIceflavor.webp?v=1784294069');

const flavorImages = {
  'Mixed Berries': mixedBerriesImg,
  'Peach Mango Watermelon': peachMangoWatermelonImg,
  'Blackberry Ice': blackberryIceImg,
  'Cool Mint': coolMintImg,
  'Grape Ice': grapeIceImg
};

const galleryImages = [
  heroImg,
  mixedBerriesImg,
  peachMangoWatermelonImg,
  blackberryIceImg,
  coolMintImg,
  grapeIceImg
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
  rating: 4.7,
  reviewsCount: 49,
  image: heroImg,
  altImage: mixedBerriesImg,
  galleryImages,
  category: 'Disposable Vape',
  brand: 'Vozol',
  puffs: '8,000 Puffs',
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
console.log('Successfully updated', filePath, 'for Product #73:', handle);
