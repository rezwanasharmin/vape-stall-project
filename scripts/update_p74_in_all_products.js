const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p74_extracted_data.json', 'utf8'));
const handle = 'vozol-gear-hookah-40000-puff-5mg-in-uae';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VozolGearHookah40000PuffDisposableVape.webp?v=1784296148');
const maidanKillerImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VozolGearHookah40000Maidankiller.webp?v=1784296148');
const twoAppleImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VozolGearHookah40000Twoapple.webp?v=1784296148');
const watermelonMintImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VozolGearHookah40000Watermelonmint.webp?v=1784296148');
const cherryColaImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VozolGearHookah40000Cherrycola.webp?v=1784296148');
const grapeIceImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VozolGearHookah40000Grapeice.webp?v=1784296148');
const love777Img = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/VozolGearHookah40000Love777.webp?v=1784296148');

const flavorImages = {
  'Maidan Killer': maidanKillerImg,
  'Two Apple': twoAppleImg,
  'Watermelon Mint': watermelonMintImg,
  'Cherry Cola': cherryColaImg,
  'Grape Ice': grapeIceImg,
  'Love 777': love777Img
};

const galleryImages = [
  heroImg,
  maidanKillerImg,
  twoAppleImg,
  watermelonMintImg,
  cherryColaImg,
  grapeIceImg,
  love777Img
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
  price: 50,
  priceFormatted: 'Dhs. 50.00',
  comparePrice: null,
  comparePriceFormatted: null,
  savingsFormatted: null,
  rating: 5.0,
  reviewsCount: 66,
  image: heroImg,
  altImage: maidanKillerImg,
  galleryImages,
  category: 'Shisha/Hookah Disposable',
  brand: 'Vozol',
  puffs: '40,000 Puffs',
  nicotine: '5mg',
  inStock: true,
  isOutOfStock: false,
  flavors,
  quantityTypes,
  flavorImages,
  description: extracted.product.description_html
};

const updatedContent = content.substring(0, startIdx + prefix.length) + JSON.stringify(products, null, 2) + ';\n';
fs.writeFileSync(filePath, updatedContent, 'utf8');
console.log('Successfully updated', filePath, 'for Product #74:', handle);
