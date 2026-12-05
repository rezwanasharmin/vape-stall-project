const fs = require('fs');

const extracted = JSON.parse(fs.readFileSync('scripts/p107_extracted_data.json', 'utf8'));
const handle = 'buy-jnr-shisha-classic-80000-puffs-3mg';

const toCloudinary = (url) => `https://res.cloudinary.com/xobokdgm/image/fetch/f_auto,q_auto/${encodeURIComponent(url)}`;

const heroImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/JNRShishaClassic80000PuffsDisposableVape.webp?v=1789925054');
const strawberryKiwiImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/STRAWBERRYKIWI_a3cbc8c7-0ff8-47b2-a70d-4b59de3a5fa5.webp?v=1789925054');
const watermelonBubblegumImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/WATERMELONBUBBLEGUM.webp?v=1789925054');
const watermelonImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/Watermelon.webp?v=1789925054');
const lemonMintImg = toCloudinary('https://cdn.shopify.com/s/files/1/0794/2737/1238/files/LemonMint.webp?v=1789925054');

const flavorImages = {
  'Strawberry Kiwi': strawberryKiwiImg,
  'Watermelon Bubblegum': watermelonBubblegumImg,
  'Watermelon': watermelonImg,
  'Lemon Mint': lemonMintImg
};

const galleryImages = [
  heroImg,
  strawberryKiwiImg,
  watermelonBubblegumImg,
  watermelonImg,
  lemonMintImg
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
  reviewsCount: 80,
  image: heroImg,
  altImage: strawberryKiwiImg,
  galleryImages,
  category: 'Shisha/Hookah Disposable',
  brand: 'JNR',
  puffs: '80,000 Puffs',
  nicotine: '3mg',
  inStock: true,
  isOutOfStock: false,
  flavors,
  quantityTypes,
  flavorImages,
  description: extracted.product.description_html
};

const updatedContent = content.substring(0, startIdx + prefix.length) + JSON.stringify(products, null, 2) + ';\n';
fs.writeFileSync(filePath, updatedContent, 'utf8');
console.log('Successfully updated', filePath, 'for Product #107:', handle);
